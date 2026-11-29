// The daily recommendation, driven over hundreds of invented students.
//
// ⚠️ THIS IS A PROPERTIES CHECK, NOT AN EXAMPLE CHECK.
//    A recommender is easy to test wrongly: pick one student, look at the ten
//    questions, decide they seem sensible. That tells you nothing about the
//    student who has answered one question, or the one who is perfect at
//    everything, or the one whose weakest topic has a gap in its ladder. The
//    interesting behaviour is at the edges, and the edges are where a feature
//    that silently does nothing hides.
//
//    So: invent students across the whole range, run the real algorithm, and
//    assert the things that must be true for ALL of them.

import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createRequire } from "node:module";

const require_ = createRequire(import.meta.url);
const out = mkdtempSync(join(tmpdir(), "rec-check-"));
let checks = 0, failures = 0;
function expect(ok, message) {
  checks += 1;
  if (!ok) { failures += 1; console.error(`  FAIL: ${message}`); }
}

try {
  execFileSync(process.execPath, [
    "node_modules/typescript/bin/tsc",
    "app/lib/subjects.ts", "app/lib/content/index.ts", "app/lib/marks.ts",
    "app/lib/difficulty.ts", "app/lib/shuffle.ts", "app/lib/daily-practice.ts",
    "--outDir", out, "--module", "commonjs", "--target", "es2020",
    "--moduleResolution", "node", "--skipLibCheck",
  ], { stdio: "inherit" });

  const { buildDailySet, eligibleTopics, smoothedAccuracy, DAILY_SIZE, subjectUnlocked } =
    require_(join(out, "daily-practice.js"));
  const { difficultyOf } = require_(join(out, "difficulty.js"));
  const { TOPIC_CONTENT } = require_(join(out, "content", "index.js"));

  const topics = eligibleTopics();
  expect(topics.length > 50, `only ${topics.length} topics are deep enough to recommend from`);
  console.log(`${topics.length} topics have a deep enough ladder to be recommended.`);

  // ── The smoothing behaves as its comment claims ───────────────────────────
  expect(smoothedAccuracy(0, 1) > 0.4, "one wrong answer pins a topic to 0% — the prior is not working");
  expect(smoothedAccuracy(0, 5) < 0.35, "five wrong out of five is not being recognised as weak");
  expect(smoothedAccuracy(0, 40) < 0.1, "forty wrong answers are still being softened — the prior never yields");
  expect(
    smoothedAccuracy(0, 5) < smoothedAccuracy(0, 1),
    "a topic failed five times must rank below one failed once",
  );
  expect(
    smoothedAccuracy(18, 30) > smoothedAccuracy(0, 3),
    "a well-attempted 60% topic should not outrank a barely-attempted one",
  );

  // ── A student with no history at all ──────────────────────────────────────
  {
    const set = buildDailySet({ userId: "new-user", scores: [], touched: new Set(), date: "2026-09-18" });
    expect(set.questions.length === DAILY_SIZE, `a brand-new student got ${set.questions.length} questions, not ${DAILY_SIZE}`);
    expect(set.focus.length > 0, "a brand-new student got no focus topics");
    expect(set.summary.length > 10, "a brand-new student got no summary line");
    expect(!set.summary.includes("NaN"), "the summary contains NaN");
  }

  // ── Hundreds of invented students ─────────────────────────────────────────
  let studied = 0;
  for (let n = 0; n < 300; n++) {
    // Deterministic pseudo-random history, so a failure can be reproduced.
    let seed = n * 2654435761 % 2147483647;
    const rnd = () => (seed = (seed * 48271) % 2147483647) / 2147483647;

    const howMany = Math.floor(rnd() * 12);
    const scores = [];
    const touched = new Set();
    for (let i = 0; i < howMany; i++) {
      const t = topics[Math.floor(rnd() * topics.length)];
      const key = `${t.subjectSlug}/${t.topicSlug}`;
      if (touched.has(key)) continue;
      touched.add(key);
      const answered = 1 + Math.floor(rnd() * 40);
      scores.push({
        subjectSlug: t.subjectSlug, topicSlug: t.topicSlug,
        questionsAnswered: answered,
        correct: Math.floor(rnd() * (answered + 1)),
      });
    }

    const date = `2026-09-${String(1 + (n % 28)).padStart(2, "0")}`;
    const set = buildDailySet({ userId: `student-${n}`, scores, touched, date });
    studied += 1;

    expect(set.questions.length === DAILY_SIZE,
      `student ${n} got ${set.questions.length} questions, not ${DAILY_SIZE}`);

    // THE CLIMB. The whole point of the feature.
    for (let i = 1; i < set.questions.length; i++) {
      expect(set.questions[i].difficulty >= set.questions[i - 1].difficulty,
        `student ${n}: the set goes backwards — level ${set.questions[i - 1].difficulty} then ${set.questions[i].difficulty}`);
    }

    // No question may appear twice in one day's set.
    const seen = new Set(set.questions.map((q) => q.question));
    expect(seen.size === set.questions.length, `student ${n} was given the same question twice in one day`);

    // ⚠️ IT MUST ACTUALLY TARGET THE WEAK TOPIC. A recommender that returns ten
    // valid questions from anywhere would pass every check above and do
    // nothing useful. If the student has attempted anything, their single
    // weakest attempted topic must be one of the ones drawn from.
    //
    // ⚠️ "WEAKEST" MEANS WEAKEST AMONG SUBJECTS THIS STUDENT IS ALLOWED.
    // When the History gate went in, this check failed on student 86, whose
    // weakest topic was History on fewer than 11 answers — and the gate was
    // right to leave it out. The check predated the rule, so it was asking for
    // exactly the thing the rule forbids. It now asks the same question the
    // algorithm does.
    const answeredBySubject = new Map();
    for (const sc of scores) {
      answeredBySubject.set(sc.subjectSlug, (answeredBySubject.get(sc.subjectSlug) ?? 0) + sc.questionsAnswered);
    }
    const allowed = scores.filter((sc) => subjectUnlocked(sc.subjectSlug, answeredBySubject));
    if (allowed.length > 0) {
      const weakest = [...allowed]
        .sort((a, b) =>
          smoothedAccuracy(a.correct, a.questionsAnswered) - smoothedAccuracy(b.correct, b.questionsAnswered))
        [0];
      const drawn = new Set(set.questions.map((q) => `${q.subjectSlug}/${q.topicSlug}`));
      expect(drawn.has(`${weakest.subjectSlug}/${weakest.topicSlug}`),
        `student ${n}: weakest topic ${weakest.subjectSlug}/${weakest.topicSlug} is not in their set`);
    }

    // Stable within a day, different between days.
    const again = buildDailySet({ userId: `student-${n}`, scores, touched, date });
    expect(JSON.stringify(again.questions) === JSON.stringify(set.questions),
      `student ${n}: two calls on the same day returned different sets`);

    // The difficulty recorded on each question matches the content.
    //
    // ⚠️ COMPARED AGAINST THE REAL CONTENT OBJECT, NOT A REBUILT ONE.
    //    The first version of this check reconstructed a question from the
    //    fields the daily set carries and re-derived from that. It reported six
    //    mismatches, and every one was the check: a rebuilt object drops the
    //    explicit `marks` override that four maths questions carry, so the
    //    reconstruction derived a different tariff and therefore a different
    //    level. The set was right the whole time. Look the original up.
    for (const q of set.questions) {
      const original = (TOPIC_CONTENT[`${q.subjectSlug}/${q.topicSlug}`].practice ?? [])
        .find((x) => x.question === q.question);
      expect(original !== undefined,
        `student ${n}: a question in the set is not in the content at all`);
      expect(original && q.difficulty === difficultyOf(q.subjectSlug, original),
        `student ${n}: a question's recorded difficulty does not match the content`);
    }
  }
  console.log(`${studied} invented students run through the real algorithm.`);

  // ── The set genuinely changes from day to day ─────────────────────────────
  {
    const scores = [{ subjectSlug: "maths", topicSlug: "algebra-basics", questionsAnswered: 20, correct: 4 }];
    const touched = new Set(["maths/algebra-basics"]);
    const a = buildDailySet({ userId: "rotator", scores, touched, date: "2026-09-18" });
    const b = buildDailySet({ userId: "rotator", scores, touched, date: "2026-09-19" });
    const sameQuestions = a.questions.filter((q) => b.questions.some((x) => x.question === q.question)).length;
    expect(sameQuestions < a.questions.length,
      "the set is identical two days running — the rotation is not rotating");
    console.log(`day-to-day overlap for one fixed student: ${sameQuestions}/${a.questions.length} questions repeat.`);
  }

  // ── Two different students on the same day are not handed the same set ────
  {
    const s = new Set();
    for (let i = 0; i < 12; i++) {
      const set = buildDailySet({ userId: `fresh-${i}`, scores: [], touched: new Set(), date: "2026-09-18" });
      s.add(set.questions.map((q) => q.question).join("|"));
    }
    expect(s.size > 1, "every brand-new student is handed the identical set");
  }

  // ── MATTHEW'S RULE: no History unless you have done more than 10 of it ────
  //
  // "make sure that people who revised geography and didn't do more than 10
  // questions of History never got it on their suggested today's practice."
  //
  // Checked at the boundary on purpose. "More than 10" is exactly the kind of
  // phrase that becomes >= 10 in code, and the only way to know the line is in
  // the right place is to stand on both sides of it.
  {
    const { OPTIONAL_SUBJECT_THRESHOLD } = require_(join(out, "daily-practice.js"));
    const historyTopics = topics.filter((t) => t.subjectSlug === "history");
    expect(historyTopics.length > 0,
      "no History topic qualifies any more — this check would pass without testing anything");

    const hasHistory = (set) => set.questions.some((q) => q.subjectSlug === "history");

    // 1. A brand-new student: nothing touched, so the fallback picks untouched
    //    topics. Across many different students that fallback must never land
    //    on History — before this rule, it could.
    let newStudentsWithHistory = 0;
    for (let i = 0; i < 400; i++) {
      const set = buildDailySet({ userId: `fresh-${i}`, scores: [], touched: new Set(), date: "2026-09-21" });
      if (hasHistory(set)) newStudentsWithHistory += 1;
    }
    expect(newStudentsWithHistory === 0,
      `${newStudentsWithHistory} of 400 brand-new students were handed History`);

    // 2. Matthew's own example: revised Geography, never touched History.
    {
      const scores = [{ subjectSlug: "geography", topicSlug: "rivers", questionsAnswered: 40, correct: 10 }];
      let bad = 0;
      for (let i = 0; i < 100; i++) {
        const set = buildDailySet({ userId: `geo-${i}`, scores, touched: new Set(["geography/rivers"]), date: "2026-09-21" });
        if (hasHistory(set)) bad += 1;
      }
      expect(bad === 0, `${bad} of 100 Geography-only students were handed History`);
    }

    // 3. EXACTLY the threshold — "didn't do more than 10" — must still be
    //    locked, even when History is by far their weakest topic.
    const weakHistory = (answered) => [{
      subjectSlug: "history", topicSlug: historyTopics[0].topicSlug,
      questionsAnswered: answered, correct: 0,
    }];
    {
      const set = buildDailySet({
        userId: "boundary-10", scores: weakHistory(OPTIONAL_SUBJECT_THRESHOLD),
        touched: new Set([`history/${historyTopics[0].topicSlug}`]), date: "2026-09-21",
      });
      expect(!hasHistory(set),
        `a student with exactly ${OPTIONAL_SUBJECT_THRESHOLD} History questions was given History — "more than 10" means 11`);
    }

    // 4. One past the threshold, and History their weakest topic — now it
    //    SHOULD appear. A rule that simply bans History would pass checks 1-3
    //    and quietly remove the subject for the students who actually take it.
    {
      const set = buildDailySet({
        userId: "boundary-11", scores: weakHistory(OPTIONAL_SUBJECT_THRESHOLD + 1),
        touched: new Set([`history/${historyTopics[0].topicSlug}`]), date: "2026-09-21",
      });
      expect(hasHistory(set),
        `a student with ${OPTIONAL_SUBJECT_THRESHOLD + 1} History questions, all wrong, was NOT given History — the gate is blocking the students it should serve`);
    }

    // 5. Compulsory subjects are not gated: a new student still gets maths or
    //    science, or the card would be empty for everyone on their first day.
    {
      const set = buildDailySet({ userId: "fresh-compulsory", scores: [], touched: new Set(), date: "2026-09-21" });
      expect(set.questions.length > 0 &&
        set.questions.every((q) => ["maths", "biology", "chemistry", "physics", "english"].includes(q.subjectSlug)),
        "a brand-new student's set contains an optional subject, or is empty");
    }
    console.log(`History gate: checked at ${OPTIONAL_SUBJECT_THRESHOLD} (locked) and ${OPTIONAL_SUBJECT_THRESHOLD + 1} (unlocked), and over 500 students who never took it.`);
  }

  // ── Bug check, 2026-11-12 ────────────────────────────────────────────────
  // 1. Today's choices are shuffled, as Practice's are. In content order the
  //    right answer is option A 39% of the time; unshuffled, the daily set
  //    measured 56%.
  {
    let mc = 0, first = 0;
    for (let n = 0; n < 300; n++) {
      const set = buildDailySet({ userId: `shuffle-${n}`, scores: [], touched: new Set(), date: "2026-11-12" });
      for (const q of set.questions) {
        if (!q.choices || !q.accept) continue;
        mc++;
        if (q.accept.some((a) => a.trim().toLowerCase() === String(q.choices[0]).trim().toLowerCase())) first++;
      }
    }
    expect(mc > 50, `only ${mc} multiple-choice questions in 300 daily sets — the shuffle check has nothing to check`);
    expect(first / mc < 0.4, `the right answer is option A in ${Math.round((100 * first) / mc)}% of daily questions — are the choices being shuffled?`);
    console.log(`Daily choices: the right answer is first in ${Math.round((100 * first) / mc)}% of ${mc}.`);
  }
  // 2. A timed test may be at most a quarter self-marked when asked to be.
  //    A PE test averaged 7.9 of its 20 marks unmarkable, and could be scored
  //    out of 2.
  {
    // Its own compile: examPool imports a type from a component, which pulls
    // the React graph into a type-check this suite does not need.
    const out2 = join(out, "exam");
    execFileSync(process.execPath, [
      "node_modules/typescript/bin/tsc", "app/lib/examPool.ts", "--outDir", out2, "--rootDir", "app",
      "--module", "commonjs", "--target", "es2020", "--moduleResolution", "node", "--skipLibCheck",
      "--jsx", "preserve", "--noCheck", "--esModuleInterop",
    ], { stdio: "inherit" });
    const { collectQuestionPool, pickToMarkBudget } = require_(join(out2, "lib", "examPool.js"));
    const { getSubject } = require_(join(out2, "lib", "subjects.js"));
    const { marksFor } = require_(join(out2, "lib", "marks.js"));
    const { shuffle } = require_(join(out2, "lib", "shuffle.js"));
    for (const slug of ["physical-education", "business", "english"]) {
      const pool = collectQuestionPool(slug, getSubject(slug).years);
      let worst = 0;
      for (let n = 0; n < 200; n++) {
        const qs = pickToMarkBudget(shuffle(pool), slug, 20, undefined, 0.25);
        const selfMarks = qs.filter((q) => !q.accept).reduce((t, q) => t + marksFor(slug, q), 0);
        worst = Math.max(worst, selfMarks);
      }
      expect(worst <= 5, `${slug}: a 20-mark test had ${worst} self-marked marks (at most 5 allowed)`);
    }
    const exam = readFileSync("app/subjects/[subject]/exam/page.tsx", "utf8");
    expect(/pickToMarkBudget\(.*,\s*0\.25\)/.test(exam), "the timed test no longer caps its self-marked share");
  }

  if (failures > 0) {
    console.error(`\n${failures} of ${checks} recommendation checks FAILED.`);
    process.exit(1);
  }
  console.log(`\nAll ${checks} recommendation checks passed.`);
} finally {
  rmSync(out, { recursive: true, force: true });
}
