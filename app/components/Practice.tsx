"use client";

// Practice questions you actually answer.
//
// Type an answer, press Check, and the site marks it. That's the whole point:
// your own Revision & exam practice content says retrieval practice — trying to
// recall something and finding out whether you were right — beats rereading,
// which mostly builds false confidence. An answer sitting on screen destroys
// that, because your eye reads it before your brain attempts it.
//
// ─────────────────────────────────────────────────────────────────────────────
// TWO KINDS OF QUESTION, AND WHY
//
// Some answers a computer can mark: "75", "01011100", "DE". Those are exact.
//
// Some it genuinely cannot: "explain why hexadecimal is used". There are
// thousands of correct wordings, and comparing strings would mark good answers
// wrong while rewarding students for guessing magic words — the opposite of
// what revision should do.
//
// So questions WITH an `accept` list get auto-marked, and questions without it
// get self-marked: the model answer appears and the student judges honestly.
// Recognising which problems shouldn't be automated is a real engineering
// skill, not a cop-out.
// ─────────────────────────────────────────────────────────────────────────────

import { useState, useEffect, useRef } from "react";
import { HigherBadge } from "./HigherBadge";
import { Calculator } from "./Calculator";
import { AnswerBox } from "./AnswerBox";
import { getSubject } from "../lib/subjects";
import { recordAnswer } from "../lib/progress-actions";
import { useStoredRaw, writeStorageRaw } from "../lib/browserStore";
import {
  clearAnswers,
  parseSaved,
  saveAnswers,
  topicAnswersKey,
  type SavedAnswer,
} from "../lib/savedAnswers";
import { ReportQuestion } from "./ReportQuestion";
import { seedFromText, shuffleWithSeed } from "../lib/shuffle";
// `normalise` used to be defined right here, and MockExam.tsx imported it
// from this file. It now lives in lib/normalise.ts instead — pulled out the
// moment a THIRD place (the live quiz's server-only data layer, lib/quiz.ts)
// needed the exact same comparison and couldn't import a function from a
// "use client" file. See that file's own header comment for the full
// reasoning; nothing about how this file uses `normalise` changed.
import { markAnswer, normalise } from "../lib/normalise";
import { isOpenEnded } from "../lib/openEnded";
import { MarkTariff } from "./MarkTariff";
import { marksFor } from "../lib/marks";

type Question = {
  question: string;
  accept?: string[];
  answer: string;
  higherOnly?: boolean;
  // ── MULTIPLE CHOICE ───────────────────────────────────────────────────────
  // Present `choices` and the question renders as buttons instead of a text
  // box. There is deliberately NO separate "correctIndex" field: the right
  // answer is whichever choice appears in `accept`, so multiple choice reuses
  // the marking code that already exists rather than introducing a second,
  // subtly different way of being right. A duplicated marking path is how a
  // site ends up marking the same answer correct in one place and wrong in
  // another. The checker verifies that exactly one choice matches `accept`.
  choices?: string[];
};

type Status = "unanswered" | "correct" | "incorrect" | "selfMarked";

type QuestionState = {
  input: string;
  status: Status;
  revealed: boolean;
  /** Sent to the progress table already — possibly on an earlier visit. */
  recorded?: boolean;
  /**
   * Set when the answer only counted once accents were folded away — holds the
   * properly accented form, so the page can say "it's años, not anos". The
   * mark is given either way; see markAnswer() in lib/normalise.ts.
   */
  accentSlip?: string;
};

const EMPTY: QuestionState = { input: "", status: "unanswered", revealed: false };

// ─────────────────────────────────────────────────────────────────────────────
// TEN AT A TIME, AND A BUTTON FOR THE NEXT TEN
//
// Every practice question in a topic used to be on screen at once. That was
// fine at 18 and awkward at 38; maths topics now hold up to 128, and a page
// that opens with a hundred questions is a page nobody starts.
//
// So the pool is dealt out in sets of ten — about five minutes' work, short
// enough to finish — and "New questions" moves to the next set. Two details
// matter more than they look:
//
//   THE SET IS THE NEXT ONE, NOT A RANDOM ONE. Picking ten at random every
//   press would hand back questions already seen while others in the pool were
//   never shown at all. Walking the pool in order means the button always
//   delivers something genuinely new until the whole topic has been offered.
//
//   THE ORDER IS SHUFFLED ONCE, BY TOPIC, NOT BY THE CLOCK. Questions are
//   written in blocks — ten on simplifying, then ten on factorising — so ten
//   CONSECUTIVE questions would be ten of the same thing, and practising one
//   skill in a block is measurably worse for remembering it than mixing skills
//   up. Shuffling with the topic's own name as the seed mixes them while
//   keeping the order identical on the server and in the browser, which is
//   what stops React tearing the page down on arrival (see shuffleWithSeed).
// ─────────────────────────────────────────────────────────────────────────────
const BATCH = 10;

// ─────────────────────────────────────────────────────────────────────────────
// WHY MULTIPLE CHOICE OPTIONS ARE SHUFFLED HERE RATHER THAN TRUSTED AS WRITTEN
//
// A REAL BUG THIS FUNCTION USED TO HAVE: content is written with the correct
// choice listed FIRST, because that's the natural order to write it in — you
// think of the right answer, then think of three wrong ones to go with it.
// Nothing ever reordered them before showing them on screen, so on the huge
// majority of multiple-choice questions across the whole site, the correct
// answer sat in position A every single time. Spotted by Matthew after a
// mock exam where every question he could answer by picking "A" — a student
// could pass without knowing a single fact, which defeats the entire point
// of a revision site.
//
// The fix shuffles the DISPLAY ORDER only, once per question, not the data
// itself — `accept` still lists the right answer by its TEXT, not by
// position, so marking needs no changes at all; see the comment on
// `Question.choices` above for why there's no separate "correct index" to
// keep in sync in the first place.
// ─────────────────────────────────────────────────────────────────────────────
function shuffledChoicesFor(questions: Question[]): (string[] | undefined)[] {
  // Seeded from the question's own text rather than Math.random() — see
  // shuffleWithSeed's comment in lib/shuffle.ts for the hydration error that
  // caused, which showed up as a React console error on every topic page.
  return questions.map((q) =>
    q.choices ? shuffleWithSeed(q.choices, seedFromText(q.question)) : undefined,
  );
}

export function Practice({
  questions,
  colour,
  subject,
  topic,
  calculator = false,
}: {
  questions: Question[];
  colour: string;
  // Which topic these questions belong to, so an answer can be recorded
  // against it. Passed in rather than worked out here, because a component
  // that has to guess where it is being used is a component that will
  // eventually guess wrong.
  // Worked out on the server by topicNeedsCalculator — see that file for why
  // it cannot be worked out here.
  calculator?: boolean;
  subject: string;
  topic: string;
}) {
  const [states, setStates] = useState<Record<number, QuestionState>>({});

  // ───────────────────────────────────────────────────────────────────────────
  // WHY THIS RESET EXISTS
  //
  // React reuses a component when it appears in the same place in the tree with
  // the same type. Navigating from one topic page to another does exactly that,
  // so this component is NOT recreated — and the state survives.
  //
  // Without the reset below, a student who answered eight questions on Binary &
  // data and then clicked through to Algorithms would find those answers and
  // ticks still sitting against the new, completely different questions. They
  // are stored by position, and position 3 exists on both pages.
  //
  // This is React's documented pattern for adjusting state when a prop changes:
  // compare with the previous value during render and reset. It happens before
  // anything is painted, so there is no flicker.
  // ───────────────────────────────────────────────────────────────────────────
  // Which questions have already had an attempt recorded on this visit.
  const [recorded, setRecorded] = useState<Set<number>>(new Set());

  const [previousQuestions, setPreviousQuestions] = useState(questions);
  // Shuffled ONCE per set of questions, not on every render — otherwise the
  // buttons would reorder themselves under someone's finger while they were
  // still deciding. Reset alongside everything else the moment the topic
  // (and so the actual question list) changes, same as `states`/`recorded`.
  const [shuffledChoices, setShuffledChoices] = useState(() =>
    shuffledChoicesFor(questions),
  );
  if (questions !== previousQuestions) {
    setPreviousQuestions(questions);
    setStates({});
    // A different topic's questions: start recording again.
    setRecorded(new Set());
    setShuffledChoices(shuffledChoicesFor(questions));
  }

  // ───────────────────────────────────────────────────────────────────────────
  // SAVED ANSWERS SIT UNDERNEATH, THEY ARE NOT COPIED IN.
  //
  // What was typed before a reload lives in localStorage (see savedAnswers.ts).
  // The obvious build copies it into `states` in an effect after the page
  // loads — a setState-in-effect, which this codebase's lint rules refuse, and
  // a flash of empty boxes before the answers appear. Instead `stateFor` falls
  // back to the saved answer for any question not touched on this visit, read
  // through useStoredRaw so the server's HTML and the first paint agree.
  // ───────────────────────────────────────────────────────────────────────────
  const savedKey = topicAnswersKey(subject, topic);
  const saved = parseSaved(useStoredRaw(savedKey, null));
  const savedFor = (index: number): QuestionState | undefined => {
    const a = saved[questions[index]?.question ?? ""];
    if (!a || !["unanswered", "correct", "incorrect", "selfMarked"].includes(a.status)) return undefined;
    return { input: a.input, status: a.status as Status, revealed: Boolean(a.revealed), recorded: a.recorded };
  };

  const stateFor = (index: number) => states[index] ?? savedFor(index) ?? EMPTY;

  // ── Which ten are on screen ───────────────────────────────────────────────
  // `order` holds POSITIONS in the full pool, not questions, and every piece of
  // state below is still keyed by a question's position in that pool. That is
  // deliberate: the flashcard deck once counted a card by its SLOT, and Shuffle
  // moving a card into a used slot made it stop counting. Identity belongs to
  // the question, never to where it currently happens to sit on screen.
  const order = shuffleWithSeed(
    questions.map((_, i) => i),
    seedFromText(`${subject}/${topic}`),
  );
  const setCount = Math.max(1, Math.ceil(order.length / BATCH));
  // Which set you were on is remembered on this device, like the answers
  // themselves — coming back to a topic and being dropped at set 1 with every
  // question already ticked is the reason this is stored at all.
  const setKey = `practice-set:${subject}/${topic}`;
  const storedSet = Number.parseInt(useStoredRaw(setKey, "0") ?? "0", 10);
  const currentSet = Number.isFinite(storedSet) && storedSet > 0 ? storedSet % setCount : 0;
  const shown = order.slice(currentSet * BATCH, currentSet * BATCH + BATCH);
  const listRef = useRef<HTMLOListElement>(null);

  function nextSet() {
    writeStorageRaw(setKey, String((currentSet + 1) % setCount));
    // The new questions replace the old ones in place, so without this the
    // page stays scrolled to wherever the LAST set's question 8 was — which
    // looks like nothing happened.
    listRef.current?.scrollIntoView({ block: "start", behavior: "smooth" });
  }

  function update(index: number, changes: Partial<QuestionState>) {
    setStates((current) => ({
      ...current,
      [index]: { ...(current[index] ?? savedFor(index) ?? EMPTY), ...changes },
    }));
  }

  // Everything touched on this visit is written back. An effect, not the
  // handlers, because a multiple-choice click runs two updates in one tick
  // (the pick, then the check) and only the settled state is worth saving.
  // Writing to localStorage is talking to the outside world, which is exactly
  // what an effect is for; it sets no React state.
  useEffect(() => {
    const changes: Record<string, SavedAnswer> = {};
    for (const [i, st] of Object.entries(states)) {
      const q = questions[Number(i)];
      if (q) changes[q.question] = { input: st.input, status: st.status, revealed: st.revealed, recorded: st.recorded };
    }
    if (Object.keys(changes).length > 0) saveAnswers(savedKey, changes);
  }, [states, questions, savedKey]);

  const anythingSaved = questions.some((_, i) => stateFor(i).status !== "unanswered" || stateFor(i).input);

  function startAgain() {
    clearAnswers(savedKey);
    setStates({});
  }

  // `given` lets a click pass its answer straight in. Without it, a choice
  // button would have to setState and then read the state back in the same
  // tick — which React does not do, so the first click always marked the
  // PREVIOUS selection. Passing the value avoids the race entirely.
  function check(index: number, question: Question, given?: string) {
    const typed = given ?? stateFor(index).input;
    if (!typed.trim()) return;

    const { correct: isCorrect, want } = markAnswer(typed, question.accept ?? []);
    // ⚠️ A question answered on an EARLIER visit has already been recorded, and
    // after a reload the `recorded` set below is empty again. Without the saved
    // flag, reloading and pressing Check would count the same answer twice.
    const alreadyRecorded = recorded.has(index) || Boolean(stateFor(index).recorded);
    update(index, { status: isCorrect ? "correct" : "incorrect", revealed: isCorrect, recorded: true, accentSlip: want });

    // ─────────────────────────────────────────────────────────────────────────
    // ONLY THE FIRST ATTEMPT AT EACH QUESTION IS RECORDED, and this was a bug
    // before it was a decision.
    //
    // The first version recorded on every press of Check. Press it twice
    // because nothing seemed to happen, or hold Enter for two seconds — key
    // repeat fires it about ten times a second — and ONE answered question
    // became twenty recorded events. Tested: 20 presses produced 20 events,
    // so the page would have reported "Questions answered: 20" and computed
    // accuracy from twenty copies of the same answer.
    //
    // Recording only the first attempt fixes the inflation, and is the better
    // statistic anyway. First-attempt accuracy is what "do I know this?"
    // actually means. If retries counted, anyone could reach 100% by guessing
    // until the tick appeared, which would make the number meaningless — and
    // the whole point of these figures is that they can be trusted.
    //
    // Later attempts still work normally on screen. They just aren't measured.
    // ─────────────────────────────────────────────────────────────────────────
    if (!alreadyRecorded) {
      setRecorded((previous) => new Set(previous).add(index));

      // Not awaited. The tick or cross has already appeared, because `update`
      // ran first. Waiting for a database round trip before showing the result
      // would add a visible delay to every answer for no benefit anyone can
      // see. A failure is silent for the student and logged on the server —
      // losing a statistic is a much smaller problem than an error message
      // interrupting revision.
      //
      // Wrong answers are recorded as well as right ones. Only counting
      // correct answers would make accuracy meaningless.
      void recordAnswer(subject, topic, isCorrect, question.question).catch(() => {});
    }
  }

  // The score is about the set on screen, not the whole topic. "3 out of 214
  // marks" on a maths topic would be true, useless and quietly demoralising;
  // the whole-topic figure is the separate line under the button.
  const inSet = shown.map((i) => ({ q: questions[i], i })).filter((x) => x.q);
  // ⚠️ "Has an accept list" is no longer the same question as "the site marks
  // it". An open-ended question keeps its accept list — the phrasings in it are
  // still the model answers worth showing — but nothing on screen ever turns it
  // green, so counting it in the denominator would make the score fall every
  // time one appeared, through no fault of the student. Scored means MARKED.
  const scored = (q: Question) => Boolean(q.accept) && !isOpenEnded(q);
  const markable = inSet.filter((x) => scored(x.q)).length;
  const correct = inSet.filter(
    (x) => scored(x.q) && stateFor(x.i).status === "correct",
  ).length;
  const attempted = inSet.filter(
    (x) => scored(x.q) && stateFor(x.i).status !== "unanswered",
  ).length;
  const attemptedInTopic = questions.filter(
    (q, i) => scored(q) && stateFor(i).status !== "unanswered",
  ).length;
  const markableInTopic = questions.filter(scored).length;

  // ───────────────────────────────────────────────────────────────────────────
  // THE SCORE IS OUT OF MARKS, NOT OUT OF QUESTIONS — Matthew's ask.
  //
  // A flat count says a one-word recall and a four-step calculation are worth
  // the same, which is the one thing a real paper never says. Weighting by the
  // tariff means the score on screen moves the way a real score would: getting
  // the long question right is worth more than getting three short ones right.
  //
  // Only the AUTO-MARKED questions count, exactly as the old count did — a
  // self-marked question has no verdict for the site to add up, and quietly
  // folding in a mark the student awarded themselves would inflate the number
  // without their knowing.
  // ───────────────────────────────────────────────────────────────────────────
  const totalMarks = inSet.reduce(
    (sum, x) => (scored(x.q) ? sum + marksFor(subject, x.q) : sum),
    0,
  );
  const earnedMarks = inSet.reduce(
    (sum, x) =>
      scored(x.q) && stateFor(x.i).status === "correct" ? sum + marksFor(subject, x.q) : sum,
    0,
  );

  // The calculator takes the subject's own colour, not the year colour.
  const calculatorSubject = getSubject(subject);

  return (
    <div>
      {calculator && (
        <div className="mb-3 flex justify-end">
          <Calculator colour={calculatorSubject?.accent ?? colour} mascot={calculatorSubject?.mascot} />
        </div>
      )}

      {/* Score, shown only once something has been attempted — a 0/14 staring
          at you before you start is discouraging and tells you nothing. */}
      {attempted > 0 && (
        <div
          className="mb-4 rounded-2xl px-5 py-3.5 font-medium"
          style={{ backgroundColor: `${colour}14`, color: colour }}
        >
          {earnedMarks} out of {totalMarks} marks
          {correct !== earnedMarks || markable !== totalMarks
            ? ` · ${correct}/${markable} questions`
            : ""}
          {attempted < markable && ` · ${markable - attempted} still to try`}
        </div>
      )}

      {/* Answers are kept on this device between visits, so there has to be a
          way to wipe them and have another go from scratch. */}
      {anythingSaved && (
        <div className="-mt-2 mb-3 flex items-center justify-between gap-3 text-xs opacity-60">
          <span>Your answers are saved on this device.</span>
          <button type="button" onClick={startAgain} className="tap-pad-xs font-medium underline-offset-2 hover:underline">
            Clear my answers
          </button>
        </div>
      )}

      <ol ref={listRef} className="scroll-mt-20 space-y-3">
        {shown.map((index, position) => {
          const item = questions[index];
          const state = stateFor(index);
          // ⚠️ An accept list is no longer enough to earn a Check button. A
          // question that asks for ONE OF many right answers has an answer
          // space no list can finish, so the site must not claim a verdict on
          // it — see lib/openEnded.ts. It still gets an answer box, because
          // committing to an answer before reading the model one is the whole
          // of retrieval practice; what it loses is the false confidence.
          const openEnded = isOpenEnded(item);
          const autoMarked = Boolean(item.accept) && !openEnded;
          const typeable = Boolean(item.accept);
          // The shuffled DISPLAY order — see shuffledChoicesFor's comment.
          // `item.choices` below still guards whether this is a multiple
          // choice question at all; this is only ever read once that's true.
          const choices = shuffledChoices[index];

          return (
            <li
              key={item.question}
              className="rounded-2xl border border-white/60 bg-white/70 p-5 shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-white/5"
            >
              <div className="flex gap-4">
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white"
                  style={{ backgroundColor: colour }}
                >
                  {position + 1}
                </span>

                <div className="min-w-0 flex-1">
                  {item.higherOnly && (
                    <p className="mb-2">
                      <HigherBadge />
                    </p>
                  )}
                  {/* The tariff prints INLINE, right after the question, the way a paper
                      does — "...find the area of the larger. [3 marks]".
                  
                      ⚠️ It used to sit in its own right-hand column, and that broke the
                      phone. A flex row reserves the badge's width down the whole height of
                      the block, so on a 320px screen a three-word line became one word per
                      line beside an otherwise empty column. Inline costs nothing at any
                      width and is closer to the real thing anyway. */}
                  <p className="whitespace-pre-line font-medium leading-relaxed">
                    {item.question}
                    <MarkTariff marks={marksFor(subject, item)} />
                  </p>

                  {typeable ? (
                    <>
                      {item.choices ? (
                        /* ── Multiple choice ──────────────────────────────
                           Answered state is locked: once you have picked, the
                           buttons stop responding. Re-clicking would let you
                           cycle through options until one turned green, which
                           is not revision, and it would also mean the progress
                           figures counted a guessed answer as knowledge. */
                        <div className="mt-3 grid gap-2 sm:grid-cols-2">
                          {choices!.map((option, optionIndex) => {
                            const picked = state.input === option;
                            const answered = state.status !== "unanswered";
                            const isRight = (item.accept ?? []).some(
                              (valid) => normalise(valid) === normalise(option),
                            );
                            // Reveal the right answer once they have committed,
                            // whether they got it or not — being told only
                            // "wrong" teaches nothing.
                            const show = answered && (picked || isRight);
                            return (
                              <button
                                key={option}
                                type="button"
                                disabled={answered}
                                onClick={() => {
                                  update(index, { input: option });
                                  check(index, item, option);
                                }}
                                // ⚠️ 43px measured on an iPhone SE — one pixel
                                // under Apple's 44 and under this project's
                                // own rule, on the single control a phone
                                // user taps most on the whole site. `min-h`
                                // rather than more padding, so a one-line
                                // option grows to 44 and a wrapped one is
                                // unchanged.
                                className={`flex min-h-11 items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-sm transition ${
                                  show && isRight
                                    ? "border-green-600/60 bg-green-500/15 font-medium"
                                    : show
                                      ? "border-red-600/50 bg-red-500/10"
                                      : answered
                                        ? "border-black/10 opacity-55 dark:border-white/10"
                                        : "border-black/10 hover:border-black/25 hover:bg-black/5 dark:border-white/15 dark:hover:border-white/30 dark:hover:bg-white/10"
                                }`}
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-px font-semibold opacity-45"
                                >
                                  {"ABCDEF"[optionIndex]}
                                </span>
                                <span className="min-w-0 flex-1">{option}</span>
                                {show && (
                                  <span aria-hidden="true" className="font-bold">
                                    {isRight ? "\u2713" : "\u2717"}
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      ) : (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {/* Enter still checks — see AnswerBox. It grows as
                            the answer gets longer, so a sentence stays readable. */}
                        <AnswerBox
                          value={state.input}
                          onChange={(input) => update(index, { input, status: "unanswered" })}
                          // Enter does whatever the one button here does. On an
                          // open-ended question there is nothing to check, so it
                          // reveals instead of silently doing nothing.
                          onSubmit={() =>
                            autoMarked
                              ? check(index, item)
                              : update(index, { revealed: true, status: "selfMarked" })
                          }
                          ariaLabel={`Answer to question ${position + 1}`}
                        />
                        {/* ⚠️ NO CHECK BUTTON ON AN OPEN-ENDED QUESTION. A
                            button labelled Check promises a verdict, and on a
                            question with hundreds of right answers the site
                            cannot give one honestly — it was marking "teacher"
                            wrong on "give one situation where you'd use
                            usted". Offering the model answer instead is the
                            truthful version of the same button. */}
                        {autoMarked && (
                          <button
                            type="button"
                            onClick={() => check(index, item)}
                            className="min-h-11 rounded-lg px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90"
                            style={{ backgroundColor: colour }}
                          >
                            Check
                          </button>
                        )}
                        {!state.revealed && (
                          <button
                            type="button"
                            onClick={() => {
                              // ⚠️ Revealing spends the first attempt. Without
                              // this, Show answer → type it in → Check was
                              // recorded as a CORRECT first attempt, in the
                              // statistics and in mastery. The Check still
                              // works on screen afterwards; it just isn't
                              // measured — the same rule as a second try.
                              if (autoMarked) setRecorded((previous) => new Set(previous).add(index));
                              update(index, { revealed: true, status: "selfMarked", ...(autoMarked ? { recorded: true } : {}) });
                            }}
                            className={
                              autoMarked
                                ? "min-h-11 rounded-lg border border-black/10 px-3.5 py-2 text-sm font-medium transition hover:bg-black/5 dark:border-white/15 dark:hover:bg-white/10"
                                : "min-h-11 rounded-lg px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90"
                            }
                            style={autoMarked ? undefined : { backgroundColor: colour }}
                          >
                            {autoMarked ? "Show answer" : "Show model answer"}
                          </button>
                        )}
                      </div>
                      )}

                      {/* role="status" makes screen readers announce the result
                          as soon as it appears, rather than leaving blind users
                          with no idea whether they got it right. */}
                      {state.status === "correct" && (
                        <p
                          role="status"
                          className="mt-3 font-semibold text-green-700 dark:text-green-400"
                        >
                          ✓ Correct
                          {/* ⚠️ The mark is already given. This only says what
                              the accented spelling is, because in these
                              languages an accent is sometimes the whole word —
                              tú is "you" and tu is "your". Marking it wrong
                              would punish a UK keyboard; saying nothing would
                              teach the wrong spelling. */}
                          {state.accentSlip && (
                            <span className="ml-2 font-normal opacity-80">
                              — mind the accents: it&rsquo;s {state.accentSlip}
                            </span>
                          )}
                        </p>
                      )}
                      {state.status === "incorrect" && (
                        <p
                          role="status"
                          className="mt-3 font-semibold text-red-700 dark:text-red-400"
                        >
                          {item.choices ? "\u2717 Not quite" : "✗ Not quite — try again, or reveal the answer"}
                        </p>
                      )}
                    </>
                  ) : (
                    // No accept list, so this one can't be machine-marked.
                    !state.revealed && (
                      <button
                        type="button"
                        onClick={() => update(index, { revealed: true })}
                        className="mt-3 min-h-11 rounded-lg border border-black/10 px-3.5 py-2 text-sm font-medium transition hover:bg-black/5 dark:border-white/15 dark:hover:bg-white/10"
                      >
                        Show model answer
                      </button>
                    )
                  )}

                  {state.revealed && (
                    <div
                      className="mt-3 rounded-xl px-4 py-3"
                      style={{ backgroundColor: `${colour}14` }}
                    >
                      <p className="text-xs font-semibold uppercase tracking-wider opacity-50">
                        {autoMarked ? "Answer" : "Model answer — mark your own"}
                      </p>
                      <p className="mt-1 whitespace-pre-line leading-relaxed opacity-85">
                        {item.answer}
                      </p>
                    </div>
                  )}

                  {/* Only once the answer is on screen — see the comment in
                      ReportQuestion.tsx. Before that, "this looks wrong" is
                      what being stuck feels like, not what a mistake looks
                      like. */}
                  {state.revealed && (
                    <ReportQuestion
                      subjectSlug={subject}
                      topicSlug={topic}
                      question={item.question}
                    />
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      {setCount > 1 && (
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
          <button
            type="button"
            onClick={nextSet}
            className="min-h-11 rounded-xl px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
            style={{ backgroundColor: colour }}
          >
            New questions
          </button>
          <p className="text-sm opacity-60">
            Set {currentSet + 1} of {setCount} · {questions.length} questions in this topic
            {attemptedInTopic > 0 &&
              ` · you have answered ${attemptedInTopic} of ${markableInTopic}`}
          </p>
        </div>
      )}

      <p className="mt-4 text-sm opacity-50">
        {markable > 0
          ? "Write your answer before checking. Deciding you knew it after seeing the answer is the most common way to waste revision time."
          : "Write your answer out in full before revealing the model answer, then mark yourself honestly against it."}
      </p>
    </div>
  );
}
