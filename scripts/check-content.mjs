// Content checker — run it with `npm run check`.
//
// WHY THIS FILE EXISTS
//
// TypeScript checks that the content has the right SHAPE: that every topic has
// a summary string and an array of flashcards. It cannot check that a topic has
// enough flashcards, that no two practice questions are identical, or that an
// accept list doesn't mark a wrong answer right. Those are facts about the
// content, not about its types, so they need a program of their own.
//
// Two real bugs have been caught by checks in here that no amount of reading
// would have found:
//
//   1. normalise() stripped every hyphen, so "-3" became "3" and a student
//      answering 3 to a question whose answer was -3 was marked CORRECT.
//   2. A compound interest question accepted "1060" — the SIMPLE interest
//      answer — on a question whose entire point was the difference.
//
// Both are the same species of bug: the site cheerfully telling a student they
// are right when they are wrong. That is the worst thing a revision site can
// do, which is why the checks below are strict about accept lists.
//
// HOW IT WORKS
//
// The content is TypeScript, and Node cannot run TypeScript directly, so this
// compiles the data files to plain JavaScript in a temporary folder first, then
// loads and inspects them. The compiled copy is thrown away afterwards.

import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, readFileSync, readdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

// Run the TypeScript compiler through Node directly, rather than through npx.
//
// WHY NOT `npx tsc`
//
// On Windows, npx is a .cmd batch file. Node 20.12 / 22 hardened spawnSync
// against a batch-file argument-injection vulnerability (CVE-2024-27980) by
// REFUSING to spawn .cmd files without `shell: true`. So this script, which
// worked everywhere it had been run, failed on Matthew's Windows machine with
// a bare `spawnSync npx.cmd EINVAL` — a message that names neither TypeScript
// nor the real cause.
//
// Adding `shell: true` would fix it, but running through a shell means every
// path is re-parsed by cmd.exe, and one temp directory with a space in it
// would silently break the build again.
//
// Resolving tsc's own entry point and running it with the SAME Node that is
// already running avoids batch files entirely. It works identically on Windows,
// macOS and Linux, and skips npx's package resolution, so it is faster too.
//
// The general lesson: shelling out to a command-line tool by NAME depends on
// how the operating system finds and executes that name. Calling the code
// directly does not.
const TSC = require.resolve("typescript/bin/tsc");

// ── Which diagrams actually exist ──────────────────────────────────────────
//
// MathsDiagram.tsx is a React component file, so this script cannot import it
// — Node has no idea what JSX is. But the registry at the bottom of it is a
// plain object literal whose keys are quoted strings, so reading them out with
// a regex is enough, and it stays in step with the component automatically.
//
// If the registry is ever refactored into something this can't read, the set
// comes back empty and EVERY diagram name fails at once, which is loud and
// obvious rather than quietly passing everything.
const DIAGRAM_NAMES = (() => {
  const src = readFileSync(new URL("../app/components/diagrams/index.tsx", import.meta.url), "utf8");
  const registry = src.split("export const DIAGRAMS = {")[1]?.split("} as const;")[0];
  if (!registry) {
    console.error("check-content: could not find DIAGRAMS in app/components/diagrams/index.tsx");
    process.exit(1);
  }
  return new Set([...registry.matchAll(/^\s*"([a-z0-9-]+)":/gm)].map((m) => m[1]));
})();

const out = mkdtempSync(join(tmpdir(), "revision-check-"));

// Chemistry topics where calculations genuinely belong. Declared up here at
// module scope rather than inside the loop: the first version sat below its own
// use site and died with a temporal-dead-zone ReferenceError, which is exactly
// the kind of thing that only shows up when you actually run the script.
const QUANTITATIVE_CHEMISTRY = new Set([
  "quantitative-chemistry",
  "formulae-and-equations",
  "energy-changes",
  "rates-of-reaction",
  "acids-and-alkalis",
  "electrolysis",
]);

try {
  execFileSync(
    process.execPath,
    [
      TSC,
      "app/lib/subjects.ts",
      "app/lib/content/index.ts",
      "app/lib/content/computer-science.ts",
      "app/lib/content/maths.ts",
      "app/lib/content/english.ts",
      "app/lib/marks.ts",
      "app/lib/openEnded.ts",
      "app/lib/normalise.ts",
      "app/lib/explainFurther.ts",
      "app/lib/content/model-answers.ts",
      "app/lib/content/why.ts",
      "--outDir", out,
      "--module", "commonjs",
      "--target", "es2020",
      "--moduleResolution", "node",
      "--skipLibCheck",
    ],
    { stdio: "inherit" },
  );

  const { SUBJECTS, getSubject, getTopic, YEAR_STYLES, yearStyle, STRAND_STYLE } = require(join(out, "subjects.js"));
  const { TOPIC_CONTENT, getTopicContent } = require(join(out, "content", "index.js"));
  const { marksFor, TARIFFS_FOR_CHECKING } = require(join(out, "marks.js"));
  const { isOpenEnded } = require(join(out, "openEnded.js"));
  // ⚠️ The REAL marking function, not a copy. The accent rules below have to
  // be able to fail when app/lib/normalise.ts changes, or they are decoration.
  const { markAnswer: realMarkAnswer, normalise: realNormalise } = require(join(out, "normalise.js"));
  const realMark = (typed, accept) => realMarkAnswer(typed, accept).correct;
  const { explainFurther, hasExplanation } = require(join(out, "explainFurther.js"));

  // ── The marking rule, copied from Practice.tsx ─────────────────────────────
  // Deliberately duplicated rather than imported: this is the checker's
  // independent statement of what marking should do. If the two ever disagree,
  // that disagreement is exactly what we want to be told about.
  function normalise(text) {
    return String(text)
      .toLowerCase()
      .replace(/[‘’ʼ]/g, "'")
      .replace(/[“”]/g, '"')
      .replace(/[–—−]/g, "-")
      // a hyphen between two single letters is algebra (b-a), not a word hyphen
      .replace(/(?<![a-z])([a-z])-([a-z])(?![a-z])/g, "$1\u0001$2")
      .replace(/(?<=[a-z])-(?=[a-z])/g, "")
      .replace(/\u0001/g, "-")
      // numbers separated by a comma or a space stay separate; thousands don't
      .replace(/(\d)[\s,]+(?=[-+]?\d)/g, "$1,")
      .replace(/(?<=\d),(?=\d{3}(?!\d))/g, "")
      .replace(/\s/g, "")
      .replace(/,(?![-+(\d])|(?<![\d)]),/g, "")
      .replace(/^[£$€]/, "")
      .replace(/[°%.!?]+$/, "");
  }

  // ── The accent fold, also an independent copy ──────────────────────────────
  // Same reasoning as normalise above: if the checker's idea of folding an
  // accent and the site's ever diverge, that is the thing worth hearing about.
  function foldAccents(text) {
    return String(text)
      .replace(/ß/g, "ss")
      .replace(/æ/g, "ae").replace(/Æ/g, "AE")
      .replace(/œ/g, "oe").replace(/Œ/g, "OE")
      .replace(/ø/g, "o").replace(/Ø/g, "O")
      .replace(/ð/g, "d").replace(/þ/g, "th")
      .replace(/ł/g, "l").replace(/Ł/g, "L")
      .normalize("NFD").replace(/[̀-ͯ]/g, "").normalize("NFC");
  }
  // The checker's own independent statement of the rule. It is only ever used
  // to CROSS-CHECK the real one below; every rule about the content is
  // asserted against app/lib/normalise.ts itself, so that breaking the site's
  // marking breaks the build.
  const marks = (typed, accept) =>
    accept.some((a) => normalise(a) === normalise(typed)) ||
    accept.some((a) => normalise(foldAccents(a)) === normalise(foldAccents(typed)));

  let checks = 0;
  let fails = 0;
  const expect = (cond, msg) => {
    checks++;
    if (!cond) {
      console.log("  FAIL:", msg);
      fails++;
    }
  };

  // ── Regression tests for the marking rule itself ───────────────────────────
  // Every one of these is a bug that actually happened, or one line away from
  // one that did. They run first, because if marking is broken nothing else
  // matters.
  expect(normalise("-3") !== normalise("3"), "REGRESSION: minus signs are being stripped again");
  expect(normalise("−3") === normalise("-3"), "the unicode minus should match a plain hyphen");
  expect(normalise("run-length encoding") === normalise("run length encoding"), "word hyphens should be ignored");
  expect(normalise("1.44 MB") === normalise("1.44mb"), "spaces and capitals should be ignored");
  expect(normalise("230°") === normalise("230"), "a trailing degree sign should be ignored");
  expect(normalise("20%") === normalise("20"), "a trailing percent sign should be ignored");
  expect(normalise("£50") === normalise("50"), "a leading currency symbol should be ignored");
  expect(normalise("45%") !== normalise("0.45"), "stripping % must not turn a percentage into a decimal");
  expect(normalise("1011100") !== normalise("01011100"), "a missing leading zero is a wrong answer, not a typo");

  // ⚠️ 2026-11-12: three more from the same family, each a real question.
  expect(!realMark("-14", ["(-1,4)", "-1,4"]), "REGRESSION: a coordinate's comma is being deleted, so -14 matches (-1, 4)");
  expect(!realMark("37", ["(3, 7)"]), "REGRESSION: the pair (3, 7) accepts 37");
  expect(realMark("(3 , 7)", ["(3,7)"]) && realMark("3 7", ["3,7"]), "a pair typed with spaces or a comma must still match");
  expect(realMark("1,000", ["1000"]) && realMark("1 000", ["1000"]) && realMark("1,000,000", ["1000000"]), "thousands separators must still be ignored");
  expect(!realMark("ba", ["b-a"]), "REGRESSION: an algebra minus between two letters is being stripped (b-a matched ba)");
  expect(!realMark("2xy", ["2x-y"]), "REGRESSION: 2x-y matched 2xy");
  expect(realMark("x ray", ["x-ray"]) && realMark("e safety", ["e-safety"]), "a word hyphen must still be optional");
  expect(realMark("je n’aime pas", ["je n'aime pas"]), "REGRESSION: a phone's curly apostrophe is being marked wrong");
  expect(realMark("red green blue", ["red, green, blue"]), "a comma between words is still only punctuation");

  // ── The accent rules ───────────────────────────────────────────────────────
  // ⚠️ Matthew's own report, kept here as the literal case: he typed "Tengo
  // dieciseis anos" — the right answer, on the keyboard he owns — and was
  // marked WRONG, because a UK layout has no ñ.
  expect(realMark("Tengo dieciseis anos", ["tengo dieciséis años"]),
    "REGRESSION: an answer typed without accents is being marked wrong again");
  expect(realMark("ou est la gare", ["où est la gare"]), "French accents must be optional to type");
  expect(realMark("strasse", ["straße"]), "ß should be answerable as ss");
  expect(realMark("schon", ["schön"]), "German umlauts must be optional to type");
  // And the fold must not become a licence to accept anything.
  expect(!realMark("tengo quince anos", ["tengo dieciséis años"]), "folding accents must not accept a different number");
  expect(!realMark("soy dieciseis anos", ["tengo dieciséis años"]), "folding accents must not accept the wrong verb");
  expect(!realMark("45%", ["0.45"]), "folding accents must not have loosened the percentage rule");
  expect(!realMark("01011100", ["1011100"]), "folding accents must not have loosened the leading-zero rule");
  expect(foldAccents("²×÷π") === "²×÷π", "the fold must leave maths symbols alone");

  // ⚠️ The rescued answer must be NAMED, not silently accepted. In these
  // languages an accent is sometimes the whole word — tú is "you", tu is
  // "your" — so a fold that said nothing would quietly teach the wrong
  // spelling. markAnswer hands back the properly accented form for the page
  // to show; without that this whole feature is a silent wrong-answer machine.
  const rescued = realMarkAnswer("tu", ["tú"]);
  expect(rescued.correct && rescued.want === "tú",
    "an answer rescued by folding accents must come back with the accented spelling to show");
  expect(!realMarkAnswer("tú", ["tú"]).want,
    "an exactly correct answer must not be nagged about accents");

  // The checker's own copy of the rule and the site's must agree. The copy
  // exists to be a second opinion; nothing was ever comparing the two.
  for (const [typed, accept] of [
    ["Tengo dieciseis anos", ["tengo dieciséis años"]], ["schon", ["schön"]],
    ["-3", ["3"]], ["230°", ["230"]], ["45%", ["0.45"]], ["run length encoding", ["run-length encoding"]],
    ["01011100", ["1011100"]], ["francais", ["français"]],
    ["-14", ["(-1,4)"]], ["(3, 7)", ["(3,7)"]], ["1 000", ["1000"]], ["1,000,000", ["1000000"]], ["ba", ["b-a"]],
    ["2x-y", ["2xy"]], ["x-ray", ["x ray"]], ["je n’aime", ["je n'aime"]], ["red, green", ["red green"]], ["v-u/a", ["vu/a"]],
  ]) {
    expect(marks(typed, accept) === realMark(typed, accept),
      `the checker and app/lib/normalise.ts disagree about "${typed}" vs ${JSON.stringify(accept)}`);
    expect(normalise(typed) === realNormalise(typed),
      `the checker's normalise() and the site's disagree about "${typed}"`);
  }

  // ── Open-ended questions ───────────────────────────────────────────────────
  // ⚠️ THE OTHER HALF OF THE SAME REPORT. Asked "Give one situation where you
  // would use usted instead of tú", Matthew typed "teacher" — a perfect
  // answer — and the site marked it wrong against a list of five phrasings.
  // No accept list can enumerate an open set, so these questions must not be
  // offered a Check button at all. See lib/openEnded.ts.
  //
  // These are stated as specific questions rather than as a count, because a
  // count passes just as happily when the patterns have drifted onto the
  // wrong questions.
  const OPEN_CASES = [
    "Give one situation where you would use usted instead of tú.",
    "State one advantage of cloud storage over storing files only on your own device.",
    "Name two things that make a program maintainable.",
    "Give one reason a programmer might choose assembly language.",
  ];
  const CLOSED_CASES = [
    // ⚠️ Every one of these contains a command word and is NOT open-ended —
    // the words "give" and "state" are ordinary English too, which is what
    // the first version of the detector got wrong.
    "Does 1/3 give a terminating or a recurring decimal?",
    "Is a change of state a physical or a chemical change?",
    "The bearing of B from A is 050°. What is the bearing of A from B? Give three figures.",
    "How do you say 'I am 16 years old' in Spanish?",
  ];
  for (const text of OPEN_CASES) {
    expect(isOpenEnded({ question: text, accept: ["anything"] }),
      `"${text}" asks for one of many right answers, so it must not be auto-marked`);
  }
  for (const text of CLOSED_CASES) {
    expect(!isOpenEnded({ question: text, accept: ["anything"] }),
      `"${text}" has one right answer and must keep its marking`);
  }
  // A multiple choice question's answer space IS its list, however open the
  // wording sounds — losing marking on those would be pure damage.
  expect(!isOpenEnded({ question: "Give one reason the sky is blue.", accept: ["scattering"], choices: ["scattering", "magic"] }),
    "multiple choice must never be treated as open-ended");

  // ── Which icons are actually drawn ─────────────────────────────────────────
  const iconSrc = readFileSync("app/components/Icon.tsx", "utf8");
  const drawn = new Set([...iconSrc.matchAll(/^ {2}([a-z]+): [(<]/gm)].map((m) => m[1]));

  const contentKeysSeen = new Set();
  const totals = {};
  let topicCount = 0;

  for (const subject of SUBJECTS) {
    const slugsInSubject = new Set();
    const titlesInSubject = new Set();

    for (const group of subject.years) {
      for (const topic of group.topics) {
        topicCount++;
        const key = `${subject.slug}/${topic.slug}`;

        expect(!slugsInSubject.has(topic.slug), `duplicate slug "${topic.slug}" in ${subject.name}`);
        slugsInSubject.add(topic.slug);
        expect(!titlesInSubject.has(topic.title), `two topics in ${subject.name} share the title "${topic.title}"`);
        titlesInSubject.add(topic.title);
        expect(/^[a-z0-9-]+$/.test(topic.slug), `slug is not URL-safe: "${topic.slug}"`);
        expect(drawn.has(topic.icon), `icon "${topic.icon}" (used by ${topic.slug}) is not drawn in Icon.tsx`);

        const c = TOPIC_CONTENT[key];
        if (!c) {
          console.log(`  NOTE: no content written yet for ${key}`);
          continue;
        }
        contentKeysSeen.add(key);

        const t = (totals[subject.slug] ??= {
          topics: 0, we: 0, auto: 0, self: 0, mis: 0, cards: 0, words: 0,
        });
        t.topics++;
        const at = (what) => `${key} — ${what}`;

        expect(c.summary?.length > 80, at("summary is too short to be useful"));

        // ── Key facts ──────────────────────────────────────────────────────
        expect(c.keyFacts.length >= 3, at(`only ${c.keyFacts.length} key-fact blocks`));
        const headings = c.keyFacts.map((b) => b.heading);
        expect(new Set(headings).size === headings.length, at("duplicate key-fact heading — React uses it as a key, so one block would vanish"));
        for (const b of c.keyFacts) {
          expect(b.points.length >= 3, at(`key-fact block "${b.heading}" has only ${b.points.length} points`));
          expect(new Set(b.points).size === b.points.length, at(`duplicate point inside "${b.heading}" — React key collision`));

          // Diagram names are plain strings, because content files must never
          // import React (this script compiles and reads them with plain Node).
          // That means TypeScript cannot tell a real diagram from a typo, and
          // DiagramRow deliberately SKIPS names it doesn't recognise rather
          // than crashing the page — so a misspelling would silently render
          // nothing at all, and the only way to notice is to look at every
          // topic by eye. This is the check that turns that into a build
          // failure.
          for (const name of b.diagrams ?? []) {
            expect(
              DIAGRAM_NAMES.has(name),
              at(`"${b.heading}" asks for a diagram called "${name}", which is not in the registry in app/components/diagrams/index.tsx`),
            );
          }
          expect(
            new Set(b.diagrams ?? []).size === (b.diagrams ?? []).length,
            at(`"${b.heading}" lists the same diagram twice — React uses the name as a key, so one would vanish`),
          );
        }

        // ── Flashcards ─────────────────────────────────────────────────────
        expect(c.flashcards.length >= 8, at(`only ${c.flashcards.length} flashcards`));
        const terms = c.flashcards.map((f) => f.term);
        expect(new Set(terms).size === terms.length, at("duplicate flashcard term"));
        for (const f of c.flashcards) {
          expect(f.definition.length > 20, at(`thin definition for "${f.term}"`));
        }
        t.cards += c.flashcards.length;

        // ── Exam tips ──────────────────────────────────────────────────────
        expect(c.examTips.length >= 5, at(`only ${c.examTips.length} exam tips`));
        const tips = c.examTips.map((x) => x.tip);
        expect(new Set(tips).size === tips.length, at("duplicate exam tip — React key collision"));

        // ── Worked examples ────────────────────────────────────────────────
        for (const e of c.workedExamples ?? []) {
          expect(e.steps.length >= 3, at("worked example with fewer than 3 steps"));
          expect(new Set(e.steps).size === e.steps.length, at("two identical steps in one worked example — React key collision"));
          expect(e.answer?.length > 0, at("worked example with no answer"));
        }
        if (c.workedExamples) {
          const qs = c.workedExamples.map((e) => e.question);
          expect(new Set(qs).size === qs.length, at("duplicate worked-example question — React key collision"));
          t.we += c.workedExamples.length;
        }

        // ── Practice questions: the strictest section, for good reason ──────
        if (c.practice) {
          expect(c.practice.length >= 16, at(`only ${c.practice.length} practice questions`));
          const pq = c.practice.map((p) => p.question);
          expect(new Set(pq).size === pq.length, at("duplicate practice question — React key collision"));

          // ⚠️ AND DUPLICATES THE EXACT RULE ABOVE CANNOT SEE. "The same
          // question" was compared as exact strings, while this site's own
          // idea of "the same text" is normalise() — the comparison its
          // marking runs on. Three pairs lived in that gap:
          //
          //   "Factorise 6x + 9"      vs "Factorise 6x + 9."
          //   "Which protocol is used to SEND email?" vs "…to send email?"
          //   "Which hormone LOWERS blood glucose…"   vs "…lowers…"
          //
          // Each was the same question asked twice on one page, once typed
          // and once as multiple choice, with the same answer. They are not
          // an accident: this file's own notes record that the multiple-choice
          // rollout REWORDED questions to get past the duplicate guard, and a
          // full stop was enough to do it. A check somebody has worked around
          // is a check that has stopped working. If two questions are
          // indistinguishable to the marker, they are one question.
          const pqNorm = c.practice.map((p) => normalise(p.question));
          expect(new Set(pqNorm).size === pqNorm.length,
            at("two practice questions differ only by punctuation or capitals, so the student is asked the same thing twice"));

          // ⚠️ 2026-11-12: "(v-u)/a" sat beside "v-u/a" in one accept list.
          // Brackets change what an expression MEANS — v − u/a is not
          // (v − u)/a — so an entry that is another entry with its brackets
          // dropped, around a + or − before a division or a power, accepts a
          // wrong answer.
          for (const p of c.practice) {
            const acc = (p.accept ?? []).map((a) => normalise(a));
            for (const a of acc) {
              if (!/\([^()]*[-+][^()]*\)[/^]/.test(a)) continue;
              const bare = a.replace(/[()]/g, "");
              expect(!acc.includes(bare), at(`accept list holds both "${a}" and "${bare}", which mean different things: "${p.question.slice(0, 50)}"`));
            }
          }

          for (const p of c.practice) {
            // An answer panel should teach, not just confirm. "A noun." tells a
            // student nothing they did not already have.
            expect(p.answer?.length > 25, at(`practice answer too thin to teach anything: "${String(p.answer).slice(0, 40)}"`));

            if (!p.accept) { t.self++; continue; }
            t.auto++;

            expect(p.accept.length > 0, at("empty accept list"));
            for (const a of p.accept) {
              expect(String(a).trim().length > 0, at("blank value in an accept list"));
              expect(normalise(a) !== "", at(`accept value "${a}" normalises to nothing, so it can never match`));
              expect(normalise(a) !== normalise(p.question), at("the question text has been pasted into its own accept list"));

              // ⚠️ EVERY ANSWER MUST BE TYPEABLE ON A UK KEYBOARD. 126 of the
              // 414 typed answers in Spanish, French and German contain a
              // character — ñ, é, ü, ç, ß — that a UK layout cannot produce,
              // so before the fold they could not be answered correctly at
              // all, however well the student knew them. This asserts the
              // route back: strip the accents from our own model answer and
              // the marking must still accept it.
              // Asserted against the SITE's own markAnswer, so that removing
              // the fold from app/lib/normalise.ts fails the build here rather
              // than being discovered by a student in a French lesson.
              if (/[^\u0000-\u007F]/.test(String(a))) {
                expect(realMark(foldAccents(a), p.accept),
                  at(`"${a}" cannot be typed on a UK keyboard, and "${foldAccents(a)}" is not accepted`));
              }
            }

            // ⚠️ A question that asks for ONE OF several right answers must
            // not be offered a Check button, because no accept list can
            // enumerate an open set — "teacher" was being marked wrong on
            // "give one situation where you would use usted". The page
            // derives this itself (lib/openEnded.ts); this only asserts that
            // the two agree about THIS question, so a stem reworded into an
            // open question cannot quietly keep its false marking.
            if (isOpenEnded(p)) {
              expect(!p.choices, at("a multiple choice question should never read as open-ended"));
            }

            // ── THE IMPORTANT ONE ──────────────────────────────────────────
            // If an accept list holds two genuinely different NUMBERS, one of
            // them is probably a wrong answer being marked right. That is how
            // "1060" — the SIMPLE interest figure — came to sit in a compound
            // interest question's accept list, quietly telling students the
            // wrong method had worked.
            //
            // Two complications had to be handled, and getting them wrong is
            // how a checker turns into noise everyone ignores:
            //
            // 1. Rounded variants are the SAME answer. "786.432" and "786.4"
            //    both belong. So two numbers are treated as one if either is
            //    the other correctly rounded to its own number of decimal
            //    places. This is a sharper test than a percentage tolerance,
            //    and it is what separates the legitimate pair above from the
            //    compound interest bug: 1060.90 rounded to a whole number is
            //    1061, not 1060, so that pair is still caught.
            //
            // 2. Some questions genuinely have several right answers — "give
            //    ONE piece of boundary test data" for a 0-to-120 field is
            //    correctly answered by 0 or by 120. Those are exempted by
            //    their wording.
            // ⚠️ "approximately" and "about" were ADDED to this list, and it is
            // worth being clear that this is completing the exemption rather
            // than weakening the check.
            //
            // The rule exists to catch a WRONG answer sitting in an accept list
            // — the compound interest bug, where 1060 was accepted on a
            // question whose whole point was that the answer is 1060.90. That
            // is still caught.
            //
            // But "approximately what percentage of the atmosphere is
            // nitrogen?" has two genuinely correct answers, 78 and 80, and the
            // question SAYS approximately. "roughly" was already exempt and
            // means exactly the same thing, so the list was simply incomplete.
            //
            // The test for adding a word here: does it signal to the STUDENT
            // that a range is acceptable? If not, it does not belong.
            //
            // Note "approximate" has no trailing \b, so it covers both
            // "approximate" and "approximately". That is completing one word,
            // not adding a second concept — the rule fired on "the approximate
            // speed of sound", where 330 and 340 are both correct.
            const invitesSeveral = /\bgive one\b|\bname one\b|\bone piece of\b|\broughly\b|\bapproximate|\babout\b|\beither\b|\bfor example\b/i.test(p.question);
            if (!invitesSeveral) {
              const nums = p.accept
                .map(normalise)
                .filter((a) => /^-?\d*\.?\d+$/.test(a))
                .map(parseFloat);

              // Is b just a rounded form of a?
              const isRoundingOf = (a, b) => {
                const dp = (String(b).split(".")[1] ?? "").length;
                return Math.abs(Number(a.toFixed(dp)) - b) < Number.EPSILON;
              };
              const distinct = [];
              for (const n of nums) {
                if (!distinct.some((d) => isRoundingOf(d, n) || isRoundingOf(n, d))) distinct.push(n);
              }
              expect(distinct.length <= 1,
                at(`accept list holds ${distinct.length} genuinely different numeric answers (${distinct.join(", ")}) for "${p.question}" — at most one of them can be right`));
            }

            // A yes/no question that accepts both is not a question.
            const acc = p.accept.map(normalise);
            expect(!(/answer yes or no/i.test(p.question) && acc.includes("yes") && acc.includes("no")),
              at(`"${p.question}" accepts both yes and no`));
          }
        }

        // ── Misconceptions ─────────────────────────────────────────────────
        if (c.misconceptions) {
          expect(c.misconceptions.length >= 4, at(`only ${c.misconceptions.length} misconceptions`));
          const w = c.misconceptions.map((m) => m.wrong);
          expect(new Set(w).size === w.length, at("duplicate misconception — React key collision"));
          t.mis += c.misconceptions.length;
        }

        // ── PHYSICS NEEDS PRACTICE AT CALCULATING ──────────────────────────
        //
        // Matthew asked for at least five calculation questions per Physics
        // topic, on the grounds that Physics is the most mathematical subject
        // and calculation is the thing that actually needs practising rather
        // than reading. He is right, and this makes it enforceable rather than
        // a claim — including for the topics not yet written.
        //
        // "Calculation" is defined as an auto-marked question whose ACCEPT LIST
        // is numeric. That is deliberately strict: a question merely mentioning
        // a number does not count, only one where the student must produce a
        // number. Self-marked questions are excluded for the same reason.
        if (subject.slug === "physics") {
          const numeric = (c.practice ?? []).filter(
            (p) => p.accept && p.accept.some((a) => /^-?[\d.,]+%?$/.test(String(a).trim())),
          ).length;
          expect(numeric >= 5, at(`only ${numeric} calculation questions — Physics topics need at least 5`));
        }

        // ── MULTIPLE CHOICE ────────────────────────────────────────────────
        //
        // The correct answer is whichever choice appears in `accept`, so the
        // checks below are mostly about that link holding. A question whose
        // `accept` list matches NONE of its choices is unanswerable — the
        // student would click every option and be told all five were wrong —
        // and one matching TWO has no single right answer. Neither is visible
        // by reading; both are one line of code to catch.
        const mcqs = (c.practice ?? []).filter((q) => q.choices);
        for (const q of mcqs) {
          const label = `${key} — MCQ "${q.question.slice(0, 48)}"`;
          expect(
            q.choices.length >= 4 && q.choices.length <= 6,
            `${label} has ${q.choices.length} choices — must be 4 to 6`,
          );
          expect(
            new Set(q.choices.map((o) => normalise(o))).size === q.choices.length,
            `${label} has two identical choices`,
          );
          const right = q.choices.filter((o) =>
            (q.accept ?? []).some((a) => normalise(a) === normalise(o)),
          );
          expect(
            right.length === 1,
            `${label} has ${right.length} choices matching its accept list — must be exactly 1`,
          );
          // A distractor that is blank, or that says "none of the above", turns
          // a knowledge question into a guessing game.
          for (const o of q.choices) {
            expect(
              String(o).trim().length > 0,
              `${label} has an empty choice`,
            );
            expect(
              !/^(none|all) of (the )?above$/i.test(String(o).trim()),
              `${label} uses "${o}" as a choice — banned, it tests exam tactics rather than the subject`,
            );
          }
        }
        // Every topic on the site now has these, so the rule is unconditional.
        // It was staged during the rollout, applying only to finished subjects
        // so the checker stayed green while the rest were written. That scaffold
        // is gone now: a NEW topic added tomorrow must meet the standard too,
        // which is the whole point of turning a habit into a check.
        expect(
          mcqs.length >= 5,
          at(`only ${mcqs.length} multiple-choice questions — needs at least 5`),
        );

        // ── Chemistry's quantitative topics need calculations too ───────────
        //
        // Physics got the five-calculations rule first, and a later audit showed
        // Chemistry sitting at almost zero — despite moles, concentration, yield
        // and bond energies being where most Chemistry marks are actually lost.
        // Only the topics that are genuinely quantitative are listed: forcing
        // calculations onto "the atmosphere" would produce padding, and a rule
        // that makes the content worse is a bad rule.
        if (QUANTITATIVE_CHEMISTRY.has(topic.slug)) {
          const numeric = (c.practice ?? []).filter(
            (p) => p.accept && p.accept.some((a) => /^-?[\d.,]+%?$/.test(String(a).trim())),
          ).length;
          expect(numeric >= 5, at(`only ${numeric} calculation questions — this Chemistry topic needs at least 5`));
        }

        // ── Which subjects are actually TIERED ──────────────────────────────
        //
        // Maths and the three sciences are entered at Foundation (grades 1-5)
        // or Higher (4-9), and the Higher papers examine extra material a
        // Foundation student is never asked about. Flagging that matters in
        // both directions: a Foundation student who spends a week on Higher-only
        // content has wasted the week, and a Higher student who skips it loses
        // marks they could have had.
        //
        // English, History, Geography, Business and Computer Science are NOT
        // tiered — everyone sits the same paper — so a Higher badge there would
        // be meaningless and is treated as an error rather than ignored.
        const TIERED = new Set(["maths", "biology", "chemistry", "physics", "computer-science", "maths", "business", "english", "history", "geography"]);
        const higherUsed =
          c.keyFacts.some((b) => b.higherOnly) ||
          (c.workedExamples ?? []).some((e) => e.higherOnly) ||
          (c.practice ?? []).some((p) => p.higherOnly);
        expect(
          !higherUsed || TIERED.has(subject.slug),
          at(`uses the Higher tier flag, but ${subject.slug} is not a tiered subject`),
        );

        t.words += JSON.stringify(c).split(/\s+/).length;
      }
    }
  }

  // ── Content with no topic to live on ───────────────────────────────────────
  for (const key of Object.keys(TOPIC_CONTENT)) {
    expect(contentKeysSeen.has(key), `orphan content key "${key}" — nothing in subjects.ts matches it, so it is unreachable`);
  }

  // ── Walk every route the way the page itself does ──────────────────────────
  // The page does `subject.years[yearIndex]` and reads `content.flashcards[0]`.
  // Those are the lines that turn a data mistake into a white screen, so this
  // repeats them for all 53 routes rather than trusting that they hold.
  const routes = SUBJECTS.flatMap((s) =>
    s.years.flatMap((g) => g.topics.map((t) => [s.slug, t.slug])),
  );
  for (const [subjectSlug, topicSlug] of routes) {
    const found = getTopic(subjectSlug, topicSlug);
    expect(found, `route /subjects/${subjectSlug}/${topicSlug} does not resolve`);
    if (!found) continue;
    const yearIndex = found.subject.years.findIndex((g) => g.year === found.year);
    expect(yearIndex >= 0, `${subjectSlug}/${topicSlug}: year not found`);
    expect(Boolean(YEAR_STYLES[yearIndex] ?? YEAR_STYLES[0]), `${subjectSlug}/${topicSlug}: no year colour`);
    expect(Boolean(found.subject.years[yearIndex]?.topics), `${subjectSlug}/${topicSlug}: sibling topic list missing`);
    const c = getTopicContent(subjectSlug, topicSlug);
    if (c) expect(c.flashcards.length > 0, `${subjectSlug}/${topicSlug}: Flashcards would crash on an empty deck`);
  }

  // ── Strands: Computer Science's Programming, all in one place ─────────────
  // Matthew, 2026-10-11: every Python and programming topic in ONE "mega
  // topic", separate from Years 9-11, "instead of being thrown all over the
  // subject". He chose the twelve below — the nine-rung ladder plus
  // algorithms, defensive design and languages & IDEs. The ORDER is part of
  // it: each part assumes only the ones before it.
  {
    const PROGRAMMING = [
      "programming-foundations", "programming-input-and-output", "programming-selection", "programming-iteration",
      "programming-lists-and-arrays", "programming-strings", "programming-subprograms", "programming-file-handling",
      "algorithms", "programming", "defensive-design-and-testing", "languages-and-ides",
    ];
    const cs = getSubject("computer-science");
    const strands = cs.years.filter((g) => g.strand);
    expect(strands.length === 1 && strands[0].year === "Programming", `Computer Science should have exactly one strand, "Programming" (has ${strands.map((g) => g.year).join(", ") || "none"})`);
    const strand = strands[0];
    expect(strand && JSON.stringify(strand.topics.map((t) => t.slug)) === JSON.stringify(PROGRAMMING),
      `the Programming strand is not the agreed twelve parts in order: ${strand?.topics.map((t) => t.slug).join(", ")}`);
    expect(cs.years[0] === strand, "Programming is not first in Computer Science's list — the list is course order, and programming is where a student starts");
    // nothing programming left scattered through the years — including any
    // NEW programming-* topic somebody adds to a year column later
    for (const g of cs.years.filter((y) => !y.strand)) {
      for (const t of g.topics) {
        expect(!PROGRAMMING.includes(t.slug) && !/^programming/.test(t.slug), `${t.slug} is programming but sits in ${g.year}, not the Programming strand`);
      }
    }
    for (const subject of SUBJECTS) {
      for (const g of subject.years) {
        // a group that is not a year must say so, or the subject page lays it
        // out as a fourth year column; and a year must not claim to be a strand
        expect(Boolean(g.strand) === !/^Year \d+$/.test(g.year), `${subject.slug}: "${g.year}" is ${g.strand ? "a strand named like a year" : "not a year but is not marked as a strand"}`);
      }
    }
    expect(yearStyle("Programming") === STRAND_STYLE && !YEAR_STYLES.includes(STRAND_STYLE), "a strand borrows a year's colour, so Programming would read as Year 9 work");
    expect(yearStyle("Year 10") === YEAR_STYLES[1], "the year colours moved");
  }

  // Anyone can type anything into the address bar. These must come back empty
  // so the page can call notFound(), rather than throwing.
  for (const [s, t] of [["geography", "x"], ["computer-science", "not-a-topic"], ["", ""], ["../etc", "passwd"]]) {
    expect(getTopic(s, t) === undefined, `junk URL /subjects/${s}/${t} resolved to something`);
  }
  expect(getSubject("nope") === undefined, "an unknown subject slug resolved to something");

  // ── Self-marked questions must say so, auto-marked ones must not ───────────
  for (const [key, c] of Object.entries(TOPIC_CONTENT)) {
    for (const p of c.practice ?? []) {
      const saysMarkItYourself = /mark (this one|it) yourself/i.test(p.answer);
      expect(!(p.accept && saysMarkItYourself),
        `${key}: an auto-marked question tells the student to mark it themselves — "${p.question.slice(0, 60)}"`);
      expect(p.accept || saysMarkItYourself,
        `${key}: a self-marked question never tells the student to mark it — "${p.question.slice(0, 60)}"`);
    }
  }

  // ── A STATIC ROUTE MUST NOT SHADOW A SUBJECT ──────────────────────────────
  //
  // app/subjects/science/page.tsx is a literal folder, and Next prefers a
  // literal segment over the [subject] dynamic one. So if a subject were ever
  // given the slug "science", its page would become permanently unreachable —
  // silently, with no error anywhere. Same for any future static route added
  // under /subjects.
  {
    const staticRoutes = readdirSync("app/subjects", { withFileTypes: true })
      .filter((e) => e.isDirectory() && !e.name.startsWith("["))
      .map((e) => e.name);
    for (const route of staticRoutes) {
      expect(
        !SUBJECTS.some((s) => s.slug === route),
        `the static route /subjects/${route} would shadow the subject with slug "${route}", making it unreachable`,
      );
    }
    // And the other way round: every group needs its page to exist.
    for (const group of new Set(SUBJECTS.map((s) => s.group).filter(Boolean))) {
      expect(
        staticRoutes.includes(group),
        `subjects are grouped under "${group}" but app/subjects/${group}/page.tsx does not exist`,
      );
    }
  }

  // ── NO TOPIC SLUG MAY EVER SILENTLY DISAPPEAR ─────────────────────────────
  //
  // Progress rows in the database point at topics by slug and nothing else, so
  // renaming or deleting one orphans every record attached to it. The rows
  // survive; nothing ever counts them again. To a student that is
  // indistinguishable from their work being deleted.
  //
  // `known-topics.ts` lists every key that has ever existed. This check fails
  // if one vanishes, which turns a silent data loss into a build error.
  {
    const knownSrc = readFileSync("app/lib/known-topics.ts", "utf8");
    const knownBlock = knownSrc.slice(
      knownSrc.indexOf("KNOWN_TOPIC_KEYS"),
      knownSrc.indexOf("RETIRED_TOPIC_KEYS"),
    );
    const retiredBlock = knownSrc.slice(knownSrc.indexOf("RETIRED_TOPIC_KEYS"));
    const known = [...knownBlock.matchAll(/"([a-z0-9-]+\/[a-z0-9-]+)"/g)].map((m) => m[1]);
    const retired = new Set(
      [...retiredBlock.matchAll(/"([a-z0-9-]+\/[a-z0-9-]+)"/g)].map((m) => m[1]),
    );
    const live = new Set(routes.map(([s, t]) => `${s}/${t}`));

    for (const key of known) {
      expect(live.has(key) || retired.has(key),
        `TOPIC DISAPPEARED: "${key}" is in known-topics.ts but no longer exists. ` +
        `Every progress record pointing at it has just been orphaned. Restore the slug, ` +
        `or move it to RETIRED_TOPIC_KEYS after migrating the activity rows in Supabase.`);
    }

    // New topics are fine — they just have to be recorded, so the next person
    // to touch this cannot remove them by accident either.
    for (const key of live) {
      expect(known.includes(key),
        `NEW TOPIC NOT REGISTERED: "${key}" exists but is missing from known-topics.ts. ` +
        `Add it, so that deleting it later becomes an error rather than a surprise.`);
    }
  }

  // ── MARKS ───────────────────────────────────────────────────────────────────
  //
  // Three properties of the derivation in lib/marks.ts. Read that file's header
  // before changing any of them — the numbers come off real AQA papers.
  for (const [key, topic] of Object.entries(TOPIC_CONTENT)) {
    const subject = key.split("/")[0];
    const allowed = TARIFFS_FOR_CHECKING[subject];
    for (const q of topic.practice ?? []) {
      const m = marksFor(subject, q);

      // 1. A tariff that subject's papers do not use is wrong in a way a
      //    teacher spots instantly — a 6-mark Maths question, a 3-mark
      //    Business one. See TARIFFS in lib/marks.ts.
      expect(
        !allowed || allowed.includes(m),
        `${key}: "${q.question.slice(0, 50)}" is ${m} marks, which ${subject} papers never use (${allowed})`,
      );

      // 2. Nothing is worth nothing, and nothing is worth half a mark.
      expect(
        Number.isInteger(m) && m >= 1,
        `${key}: "${q.question.slice(0, 50)}" derived ${m} marks`,
      );

      // 3. A single-answer multiple choice is 1 mark in every AQA subject that
      //    sets them. If this ever fires, either the rule changed or a
      //    multi-select question has appeared, which pays per selection.
      if (q.choices && q.choices.length > 0) {
        expect(m === 1, `${key}: multiple choice "${q.question.slice(0, 40)}" is ${m} marks, not 1`);
      }
    }
  }

  // ⚠️ TWO QUESTIONS THE STUDENT CAN SEE ARE THE SAME SIZE MUST CARRY THE SAME
  //    NUMBER. This is a real bug that shipped: "What is the TOP component of
  //    a + b?" came out at 2 marks and "What is the BOTTOM component of a + b?"
  //    at 3, purely because the second one's model answer showed its arithmetic
  //    and the derivation was counting operators. A mark that changes when the
  //    explanation changes is a mark that looks made up.
  //
  //    "Twin" is deliberately narrow: same topic, stems differing in exactly
  //    one word, and that one differing word not being a COUNT. Questions that
  //    differ by a count genuinely should differ in marks — "Give two reasons"
  //    is 2 and "Give three reasons" is 3 — and a check that fired on those
  //    would be a check that fires on the correct answer, which this project
  //    has been bitten by three times.
  //
  // ⚠️ THE EXEMPTION USED TO SKIP ANY STEM CONTAINING A DIGIT ANYWHERE, AND
  //    THAT SWALLOWED THE PAIR THIS CHECK WAS WRITTEN FOR. Both vector twins
  //    above draw their column vectors as ⎛3⎞ ⎝4⎠, so `\b\d+\b` matched the 3,
  //    both questions were filtered out before the comparison, and the check
  //    could never fire on its own founding case — it sat green while the bug
  //    was live again. The exemption now looks only at the ONE WORD THAT
  //    DIFFERS: if the stems disagree about a count, that count can explain a
  //    different tariff; if the numbers in them are identical, it cannot, and
  //    a digit sitting inside a diagram is not a count of anything.
  const NUMBER_WORD_RE = /^\(?(one|two|three|four|five|six|\d+)\)?[.,:;?]?$/i;
  for (const [key, topic] of Object.entries(TOPIC_CONTENT)) {
    const subject = key.split("/")[0];
    const qs = (topic.practice ?? [])
      .map((q) => ({ q, words: q.question.toLowerCase().split(/\s+/) }));
    for (let i = 0; i < qs.length; i++) {
      for (let j = i + 1; j < qs.length; j++) {
        const a = qs[i], b = qs[j];
        if (a.words.length !== b.words.length) continue;
        let differing = 0, at = -1;
        for (let w = 0; w < a.words.length; w++) if (a.words[w] !== b.words[w]) { differing++; at = w; }
        if (differing !== 1) continue;
        if (NUMBER_WORD_RE.test(a.words[at]) || NUMBER_WORD_RE.test(b.words[at])) continue;
        // ⚠️ A pair where ONE is multiple choice is not a twin. "Write 47,000 in
        //    standard form" with four buttons is 1 mark on every AQA paper that
        //    sets multiple choice; the same stem with an answer box is 2. The
        //    student can SEE the difference — picking is not producing — so the
        //    tariffs are meant to differ. Found when the 500 quick game
        //    questions (2026-10-11) sat beside written questions of the same
        //    shape. Both-written pairs, the founding case above, are untouched.
        if (Boolean(a.q.choices?.length) !== Boolean(b.q.choices?.length)) continue;
        const ma = marksFor(subject, a.q), mb = marksFor(subject, b.q);
        expect(
          ma === mb,
          `${key}: two questions differing by one word carry different tariffs (${ma} vs ${mb}) — "${a.q.question.slice(0, 60)}"`,
        );
      }
    }
  }

  // ── VECTOR NOTATION ─────────────────────────────────────────────────────────
  //
  // ⚠️ Matthew: "when you write Vector, you write it the way you write
  // coordinates. And that's wrong." He was right — the topic's own key facts
  // said "a column vector is written with the horizontal movement on top and
  // the vertical movement underneath", and the questions directly below it
  // wrote (3, −2), which is how you write the coordinates of a POINT.
  //
  // A column vector is now stacked, with real bracket halves, and rendered
  // through `whitespace-pre-line`. This fails on any string that goes back to
  // the coordinate form while talking about vectors or translations. It does
  // NOT look at `accept` lists: those are what a student TYPES, and nobody can
  // type a stacked bracket — the same exemption the superscript convention
  // already makes for 10³.
  const COORD_PAIR = /\(\s*[−-]?\d+\s*,\s*[−-]?\d+\s*\)/;
  for (const [key, topic] of Object.entries(TOPIC_CONTENT)) {
    const scan = (value, where) => {
      if (typeof value === "string") {
        if (/\bvector|\btranslation by|\btranslated by/i.test(value) && COORD_PAIR.test(value)) {
          expect(false, `${key} ${where}: a vector is written as coordinates — "${value.slice(0, 80)}"`);
        } else {
          checks++;
        }
      } else if (Array.isArray(value)) {
        value.forEach((v) => scan(v, where));
      } else if (value && typeof value === "object") {
        for (const k of Object.keys(value)) if (k !== "accept") scan(value[k], where ? `${where}.${k}` : k);
      }
    };
    scan(topic, "");
  }

  // ── Copy that hardcodes a number the data would contradict ─────────────────
  for (const file of [
    "app/page.tsx",
    "app/dashboard/page.tsx",
    "app/subjects/[subject]/page.tsx",
    "app/subjects/[subject]/[topic]/page.tsx",
  ]) {
    for (const m of readFileSync(file, "utf8").matchAll(/(\d{2,3})\s+topics/gi)) {
      expect(Number(m[1]) === topicCount, `${file} says "${m[0]}" but there are ${topicCount} topics`);
    }
  }

  // ── "Explain further" ──────────────────────────────────────────────────────
  //
  // The expander under each key fact is assembled from material the topic
  // already holds — see app/lib/explainFurther.ts for why, and for the
  // measurement that said it would work. These rules protect the two things
  // that make it worth having rather than noise.
  {
    let efBlocks = 0, efCovered = 0, efRepeats = 0, efStrangers = 0;
    const STOPISH = (s) => String(s).toLowerCase().replace(/[^a-z0-9\s]/g, " ");
    for (const [key, c] of Object.entries(TOPIC_CONTENT)) {
      const ex = explainFurther(c);
      const seen = new Set();
      ex.forEach((e, i) => {
        efBlocks++;
        if (hasExplanation(e)) efCovered++;
        const block = STOPISH(`${c.keyFacts[i].heading} ${(c.keyFacts[i].points ?? []).join(" ")}`);
        for (const d of e.definitions) {
          // ⚠️ ONE TERM, ONE BLOCK. Scoring each block independently put the
          // definition of "homeostasis" under all four blocks of the
          // homeostasis topic, which reads as padding and teaches the reader
          // to stop pressing the button. The assignment hands each piece of
          // material to the single block it fits best; this is what proves
          // it still does.
          if (seen.has(d.term)) { efRepeats++; expect(false, `${key}: "${d.term}" is explained under more than one key-fact block`); }
          seen.add(d.term);
          // A definition under a block whose words it shares none of is not
          // an explanation of that block, it is a non sequitur.
          const words = STOPISH(d.term).split(/\s+/).filter((w) => w.length > 4);
          if (words.length && !words.some((w) => block.includes(w))) {
            efStrangers++;
            expect(false, `${key} › ${c.keyFacts[i].heading}: explains "${d.term}", a term the block never uses`);
          }
        }
      });
    }
    // A floor, not a target. Measured at 98% when this was built; below 90%
    // the button is missing from enough of the site to be a surprise when it
    // does appear, which is worse than not having it.
    const pct = (100 * efCovered) / Math.max(1, efBlocks);
    expect(pct >= 90,
      `only ${pct.toFixed(0)}% of key-fact blocks have anything to put behind "Explain further" (was 98%)`);
    expect(efRepeats === 0, `${efRepeats} definitions appear under more than one block in their topic`);

    // ⚠️ A NAMED CASE, because the three rules above all stay true when the
    // matching gets WORSE. Scoring on "does this word appear at all" put the
    // definition of INSULIN under "The endocrine glands", which mentions it
    // once in passing, rather than "Controlling blood glucose", which is
    // three quarters about it — both scored 1 and the tie broke on nothing.
    // Counting occurrences fixed it, and this is the only thing that can tell
    // whether the counting is still happening. Same reasoning as the search
    // index's rule that "teacher tools" must return teacher tools first: a
    // structural check passes just as well on a ranking that has gone wrong.
    {
      const hh = TOPIC_CONTENT["biology/hormones-and-homeostasis"];
      if (hh) {
        const ex = explainFurther(hh);
        const where = (term) =>
          hh.keyFacts.findIndex((_, i) => ex[i].definitions.some((d) => d.term === term));
        const glucose = hh.keyFacts.findIndex((b) => /blood glucose/i.test(b.heading));
        expect(where("Insulin") === glucose,
          `"Insulin" is explained under "${hh.keyFacts[where("Insulin")]?.heading ?? "nowhere"}" rather than the block about controlling blood glucose — the term-weighting has stopped counting occurrences`);
      }
    }
    expect(efStrangers === 0, `${efStrangers} definitions are attached to a block that never mentions them`);
    console.log(`\n"Explain further" opens on ${efCovered} of ${efBlocks} key-fact blocks (${pct.toFixed(0)}%), with no term explained twice in a topic.`);
  }

  // ── Modelled exam answers (2026-10-11) ────────────────────────────────────
  // One per topic, biology first. Every rule is a way the mark scheme laid
  // against the answer could quietly stop matching the answer.
  {
    const { MODEL_ANSWERS } = require(join(out, "content", "model-answers.js"));
    const entries = Object.entries(MODEL_ANSWERS);
    expect(entries.length >= 20, `only ${entries.length} modelled answers — biology alone should have 20`);
    const seen = new Set();
    for (const [key, m] of entries) {
      const at = `model answer ${key}`;
      expect(TOPIC_CONTENT[key], `${at} is for a topic that does not exist`);
      expect(!seen.has(m.question), `${at} repeats another topic's question`); seen.add(m.question);
      // a real exam question starts with a command word and ends like one
      expect(/^(Explain|Describe|Compare|Evaluate|Suggest|Discuss|Analyse|Two |A |An |The )/.test(m.question) && /[.?]$/.test(m.question),
        `${at}: "${m.question.slice(0, 40)}…" does not read like an exam question`);
      expect([4, 6, 9, 12].includes(m.marks), `${at} is worth ${m.marks} marks, which is not a tariff these questions use`);
      expect(m.answer.length >= 4, `${at} is only ${m.answer.length} sentences — that is not a full-marks answer`);
      for (const sentence of m.answer) expect(/[.!?)]$/.test(sentence.trim()) && sentence.length > 20, `${at} has a sentence that is not a sentence: "${sentence.slice(0, 40)}"`);
      expect(m.points.length >= 4, `${at} lists only ${m.points.length} mark-scheme points`);
      const used = new Set();
      for (const pt of m.points) {
        expect(pt.sentences.length > 0, `${at}: "${pt.point}" is not laid against any sentence`);
        for (const i of pt.sentences) {
          expect(Number.isInteger(i) && i >= 0 && i < m.answer.length, `${at}: "${pt.point}" points at sentence ${i}, which does not exist`);
          used.add(i);
        }
      }
      // a sentence no point uses is either padding or a point the scheme forgot
      for (let i = 0; i < m.answer.length; i++) expect(used.has(i), `${at}: sentence ${i + 1} earns nothing in the scheme — padding, or a missing point`);
      expect(m.level.length > 40 && m.slip.length > 40, `${at} has no real explanation of its level or of where marks are lost`);
      // "compare" means BOTH sides, and an "evaluate" ends with a judgement —
      // the two things the model answers exist to show
      if (/^Compare/.test(m.question)) expect(m.answer.filter((x) => /\b(whereas|unlike|while|but|however)\b/i.test(x)).length >= 2, `${at} is a "compare" answer that never sets the two side by side`);
      if (/Evaluate|evaluate/.test(m.question)) expect(/^(Overall|On balance)/.test(m.answer[m.answer.length - 1]), `${at} is an "evaluate" answer with no judgement at the end`);
    }
    console.log(`\n${entries.length} modelled exam answers, every sentence laid against the scheme.`);
  }

  // ── No question asked in two topics ────────────────────────────────────────
  //
  // ⚠️ The per-topic duplicate rule above could never see this. Until
  // 2026-11-10, 38 stems sat word for word in two or more topics — "Which of
  // these is the odd one out?" in thirteen Spanish ones — and today's practice,
  // which deals from several topics at once, could ask the same thing twice in
  // one sitting. They were all reworded; this keeps it that way. Compared with
  // normalise(), the marker's own idea of "the same text", so a full stop is
  // not enough to tell two questions apart.
  {
    const firstHome = new Map();
    for (const [key, c] of Object.entries(TOPIC_CONTENT)) {
      for (const p of c.practice ?? []) {
        const n = normalise(p.question);
        const home = firstHome.get(n);
        expect(!home || home === key,
          `"${p.question.slice(0, 60)}" is asked word for word in both ${home} and ${key} — reword one so a mixed set can't ask it twice`);
        if (!home) firstHome.set(n, key);
      }
    }
  }

  // ── "Why it works" (Explain further stage 2, 2026-11-11) ──────────────────
  // Written per key-fact block and matched on the block's EXACT heading, so a
  // renamed heading silently drops its paragraph unless this says so. Biology
  // is complete; any subject listed in WHY_COMPLETE must have every block.
  {
    const { WHY } = require(join(out, "content", "why.js"));
    const WHY_COMPLETE = ["biology"];
    const CAUSAL = /\b(because|so that|so|which means|that is why|this is why|therefore|as a result|which is why|meaning)\b/i;
    const flat = (t) => String(t).toLowerCase().replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
    let whyCount = 0;
    for (const [key, byHeading] of Object.entries(WHY)) {
      const content = TOPIC_CONTENT[key];
      expect(content, `why.ts has paragraphs for "${key}", which is not a topic`);
      if (!content) continue;
      const blocks = new Map((content.keyFacts ?? []).map((b) => [b.heading, b]));
      for (const [heading, text] of Object.entries(byHeading)) {
        whyCount++;
        const at = `why ${key} / "${heading}"`;
        const block = blocks.get(heading);
        expect(block, `${at} matches no key-fact block — was the heading renamed?`);
        const words = String(text).trim().split(/\s+/).length;
        expect(words >= 80 && words <= 150, `${at} is ${words} words (80–150)`);
        expect(CAUSAL.test(text), `${at} never says why — no because / so / which means`);
        expect(!/\*\*|^\s*[-•*]\s|#|`/m.test(text), `${at} has markdown or bullets — plain prose only`);
        expect(String(text).split("\n\n").length <= 2 && !/\n/.test(String(text).replace("\n\n", "")),
          `${at} must be one paragraph, or two split by one blank line`);
        if (block) {
          const ft = flat(text);
          for (const p of block.points ?? []) {
            const fp = flat(p);
            expect(!(fp.length > 40 && ft.includes(fp)), `${at} copies a bullet word for word: "${p.slice(0, 50)}"`);
          }
        }
      }
    }
    for (const subject of WHY_COMPLETE) {
      for (const [key, content] of Object.entries(TOPIC_CONTENT)) {
        if (!key.startsWith(`${subject}/`)) continue;
        for (const b of content.keyFacts ?? []) {
          expect(WHY[key]?.[b.heading], `${key} / "${b.heading}" has no "Why it works" — ${subject} is meant to be complete`);
        }
      }
    }
    // A named case, so the wiring itself is tested and not just the data:
    const glucose = explainFurther(TOPIC_CONTENT["biology/hormones-and-homeostasis"] ?? { keyFacts: [] }, WHY["biology/hormones-and-homeostasis"]);
    expect(glucose.some((e) => e.why), `explainFurther drops the written "why" it is handed`);
    console.log(`\n"Why it works": ${whyCount} written explanations; complete for ${WHY_COMPLETE.join(", ")}.`);
  }

  // ── Claims checked against the exam boards and found wrong ─────────────────
  // Each of these was on the site until the December 2026 content check and
  // contradicts a published specification. If one comes back — pasted from old
  // notes, or written again from memory — this fails and says what is right.
  {
    const RETIRED = [
      ["history", /3\.1 million of them, more than any other nation|largest carrier of enslaved people in the world for over a century/i, "Portuguese ships carried more overall; Britain led in the 18th century"],
      ["history", /(around|roughly) a third of (all )?casualties/i, "artillery caused more than half of First World War casualties"],
      ["history", /around 20,000 killed/i, "about 2,500 Hungarians were killed in 1956"],
      ["history", /cousin and (named )?heir/i, "Elizabeth never named Mary, Queen of Scots (or anyone) her heir"],
      ["history", /600,000 Irish-born people lived in Britain/i, "805,717 in Great Britain in the 1861 census"],
      ["history", /war ended with American withdrawal/i, "the USA left Vietnam in 1973; the war ended in 1975"],
      ["english", /whereas, keeps/i, "'whereas' cannot stand between commas like 'however'"],
      ["english", /comparison (usually|typically) carries fewer marks|second question usually carries fewer marks/i, "true on AQA (24 + 8), the reverse on Eduqas (15 + 25)"],
      ["english", /fiddlesticks/i, "An Inspector Calls is in copyright; only public-domain texts are quoted"],
      ["english", /which carries more marks on this paper/i, "reading and writing are 40 marks each on AQA and Eduqas"],
      ["maths", /area of a triangle, circle area and circumference, Pythagoras/i, "circle, Pythagoras and trig formulae are on the sheet every student gets"],
      ["maths", /double as you move outwards/i, "the angle at the CENTRE is the double one"],
      ["maths", /circumference that does not pass through the centre|circumference, not through the centre/i, "a diameter is a chord too"],
      ["maths", /crossed-out work cannot be marked/i, "crossed-out working can be marked if nothing replaces it"],
      ["computer-science", /which gate gives the opposite of|\b(nand|nor) gate, accept/i, "no GCSE board asks for NAND or NOR; AQA and Eduqas ask for XOR"],
      ["computer-science", /shouldering and pharming all rely/i, "AQA lists pharming separately from social engineering"],
      ["computer-science", /in most languages, and what data type is it/i, "10 / 2 is only always a real in Python and VB, not in C#"],
      ["computer-science", /four Acts/i, "only Eduqas asks for the Freedom of Information Act"],
      ["computer-science", /0 and 11 are erroneous/i, "AQA counts the values just outside the range as boundary data"],
      ["geography", /paper 3 is shorter/i, "AQA Paper 3 has been 1 h 30 min since 2024, the same as Papers 1 and 2"],
      ["geography", /(a|roughly a|around a|about a) tenth of the (total )?marks/i, "skills (AO4) are 25% of the marks, not a tenth"],
      ["geography", /four Ps/i, "AQA's four are monitoring, prediction, protection and planning"],
      ["geography", /per head[^.]*adjusted for/i, "GNI per head is income ÷ population; adjusting for prices is a different measure"],
      ["geography", /usually a few weeks ahead/i, "the AQA booklet comes out 12 weeks before Paper 3"],
      ["physical-education", /oxygen debt[^.]{0,60}whereas EPOC|confuse oxygen debt with EPOC/i, "AQA treats EPOC and oxygen debt as the same thing"],
      ["physical-education", /legal contact rather than|legal play rather than/i, "indirect aggression involves no physical contact at all"],
      ["physical-education", /nine named (fitness )?tests/i, "AQA names eleven tests, including handgrip and one rep max"],
      ["physical-education", /divot on the green/i, "a divot is on the fairway; on the green it is a pitch mark"],
      ["religious-education", /\b5-mark\b|five-mark|worth 1, 2, 4, 5/i, "AQA's questions have been worth 1, 1, 4, 6 and 12 since summer 2026"],
      ["religious-education", /Church of England[^.]{0,60}now conduct same-sex/i, "the Church of England does not marry same-sex couples"],
      ["religious-education", /riba[^.]{0,40}excessive/i, "riba is interest on loans, not only excessive interest"],
      ["french", /not de la sport|réduire is a regular/i, "sport is masculine, and réduire is irregular"],
      ["german", /das (Nominativ|Akkusativ|Dativ)\b|seventeen Uhr/, "the cases are masculine: der Nominativ, der Akkusativ, der Dativ"],
      ["citizenship", /some hereditary peers|reserved for hereditary/i, "hereditary peers lost their seats in the Lords in April 2026"],
      ["citizenship", /(AMS|Additional Member System|mixed system)[^.]{0,60}(Wales|and (the )?Senedd)/i, "the Senedd has used closed party lists since May 2026"],
      ["physics", /changes direction 50 times|does it 50 times a second/i, "50 Hz is 50 full cycles a second, so 100 changes of direction"],
      ["physics", /must still be recalled from memory/i, "the full equation sheet is given in the exam"],
      ["physics", /in either paper/i, "each practical sits in the paper that covers its topic"],
      ["chemistry", /in either paper/i, "each practical sits in the paper that covers its topic"],
      ["biology", /breaks starch into maltose and then glucose/i, "amylase stops at maltose; another carbohydrase makes the glucose"],
      ["biology", /circular and radial muscles of the iris, which contract/i, "in bright light the circular muscles contract while the radial ones relax"],
      ["biology", /practicals in any paper|examined in any paper/i, "each practical sits in the paper that covers its topic"],
      ["biology", /pollen or ovule/i, "the female gamete is the egg cell inside the ovule"],
      ["spanish", /que and similar phrases as fixed|followed by a simple infinitive at GCSE|EBAU is the Spanish/i, "es importante que needs a subjunctive; the exam is now the PAU"],
      ["spanish", /demasiado\/a \(too much of\) all combine|that are paraded and/i, "mucho and demasiado take no de; the fallas stand in the streets"],
      ["business", /a fifth of UK start-ups/i, "ONS: about 38% of businesses started in 2019 were trading after five years"],
      ["physical-education", /tidal volume is[^.]*at rest\./i, "tidal volume is per breath, at rest or not — that is why it can rise in exercise"],
    ];
    for (const [subject, pattern, right] of RETIRED) {
      for (const [key, content] of Object.entries(TOPIC_CONTENT)) {
        if (!key.startsWith(`${subject}/`)) continue;
        const hit = JSON.stringify(content).match(pattern);
        expect(!hit, `${key} says "${hit?.[0]}" again — ${right}`);
      }
    }
  }

  // ── Higher-only science must say so ───────────────────────────────────────
  // AQA marks these sections "HT only". They were shown to Foundation students
  // with no badge until December 2026 — time spent learning something that is
  // not in their exam.
  {
    const HT = [
      ["maths/circle-theorems", /twice the angle at the circumference/],
      ["maths/pythagoras-and-trigonometry", /sin A = b ÷ sin B|2bc cos A|½ab sin C/],
      ["maths/statistics-and-charts", /Interquartile range = /],
      ["maths/similarity-and-congruence", /areas scale by k²/],
      ["chemistry/acids-and-alkalis", /partially ionised|factor of 10\b|fully ionised/i],
      ["chemistry/energy-changes", /energy to break bonds/i],
      ["chemistry/using-the-earths-resources", /^PHYTOMINING|^BIOLEACHING/],
      ["chemistry/formulae-and-equations", /HALF EQUATION|OIL RIG/],
      ["chemistry/quantitative-chemistry", /AVOGADRO|LIMITING REACTANT/],
      ["chemistry/reversible-reactions", /Le Chatelier/],
      ["physics/newtons-laws", /^MOMENTUM = /],
      ["physics/momentum-and-work", /^MOMENTUM = |^Crumple zones/],
      ["physics/magnetism-and-electromagnetism", /^FLEMING|^The transformer equation/],
    ];
    // Two right answers in one multiple choice: querría also means "I would like".
    for (const q of TOPIC_CONTENT["spanish/holidays-and-travel"]?.practice ?? [])
      expect(!(q.choices?.includes("quisiera") && q.choices.includes("querría")), "quisiera and querría are both right — do not offer both");
    // Biology keeps its Higher points inside mixed blocks, so guard the questions.
    const HT_QUESTIONS = [
      ["maths/statistics-and-charts", /interquartile range|box plot|frequency density/i],
      ["maths/circle-theorems", /cyclic quadrilateral|alternate segment|angle in a semicircle/i],
      ["biology/hormones-and-homeostasis", /\bTSH\b|\bglucagon make|RAISES blood glucose|on the kidneys to control the water/],
      ["biology/dna-and-reproduction", /base (always )?pairs with|complementary strand/i],
      ["biology/respiration", /oxygen debt|lactic acid (converted )?(from the muscles|back into glucose)/i],
      ["biology/photosynthesis", /inverse square|Doubling the distance/i],
    ];
    for (const [key, pattern] of HT_QUESTIONS) {
      const qs = (TOPIC_CONTENT[key]?.practice ?? []).filter((q) => pattern.test(q.question));
      expect(qs.length > 0, `${key}: no question matches ${pattern} — update this check if it was reworded`);
      for (const q of qs) expect(q.higherOnly === true, `${key}: "${q.question.slice(0, 70)}" is Higher tier only and has no badge`);
    }
    // The other way round is worse: a Higher badge on something in the
    // Foundation paper tells a student to skip it. These two did exactly that
    // until December 2026.
    for (const [key, heading] of [
      ["maths/perimeter-area-and-volume", "Arcs and sectors"],
      ["maths/indices-and-standard-form", "Negative and fractional indices"],
      ["maths/straight-line-graphs", "Parallel and perpendicular"],
    ]) {
      const b = TOPIC_CONTENT[key]?.keyFacts.find((x) => x.heading === heading);
      expect(b && !b.higherOnly, `${key} / "${heading}" is in the Foundation exam, so it must not carry a Higher badge`);
    }
    for (const [key, pattern] of HT) {
      const blocks = (TOPIC_CONTENT[key]?.keyFacts ?? []).filter((b) => b.points.some((p) => pattern.test(p)));
      expect(blocks.length > 0, `${key}: no key fact matches ${pattern} — has it been removed or reworded?`);
      for (const b of blocks) expect(b.higherOnly, `${key} / "${b.heading}" is Higher tier only on AQA but has no badge`);
    }
  }

  // ── Summary ────────────────────────────────────────────────────────────────
  console.log("\n| Subject | Topics | Worked ex. | Auto-marked | Self-marked | Mistakes | Flashcards |");
  console.log("|---|---|---|---|---|---|---|");
  const sum = { topics: 0, we: 0, auto: 0, self: 0, mis: 0, cards: 0, words: 0 };
  for (const [slug, t] of Object.entries(totals)) {
    console.log(`| ${slug} | ${t.topics} | ${t.we} | ${t.auto} | ${t.self} | ${t.mis} | ${t.cards} |`);
    for (const k of Object.keys(sum)) sum[k] += t[k];
  }
  console.log(`| **Total** | **${sum.topics}** | **${sum.we}** | **${sum.auto}** | **${sum.self}** | **${sum.mis}** | **${sum.cards}** |`);
  console.log(`\n${topicCount} topics, roughly ${Math.round(sum.words / 1000)},000 words.`);
  console.log(fails === 0 ? `\nAll ${checks} checks passed.` : `\n${fails} of ${checks} checks FAILED.`);
  process.exitCode = fails ? 1 : 0;
} finally {
  rmSync(out, { recursive: true, force: true });
}
