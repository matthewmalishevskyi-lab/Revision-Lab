"use client";

// A timed set of questions pulled from across a whole subject, rather than
// one topic at a time — closer to what a real exam paper feels like: mixed
// topics, a clock running, and one score at the end instead of a running
// tally you can top up forever.
//
// Marking reuses `normalise` from Practice.tsx rather than writing a second
// copy of "how forgiving is this comparison" — see that file's comment for
// why two slightly different copies of the same rule is a real bug waiting
// to happen, not just untidy code.
//
// Every question here carries its OWN topic (`topicSlug`/`topicTitle`),
// unlike Practice.tsx where every question on the page belongs to the one
// topic being viewed. That's the one genuine structural difference: each
// answer is recorded against the topic IT came from, not against "the exam."
// A mock exam still feeds the same progress data as ordinary practice — it's
// a different way of ANSWERING questions, not a different kind of question.

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { markAnswer, normalise } from "../lib/normalise";
import { HigherBadge } from "./HigherBadge";
import { Celebration } from "./Celebration";
import { Calculator } from "./Calculator";
import { AnswerBox } from "./AnswerBox";
import { getSubject } from "../lib/subjects";
import { recordAnswer, recordTestCompletion } from "../lib/progress-actions";
import { MarkTariff } from "./MarkTariff";
import { marksFor } from "../lib/marks";
import { pace, spokenDuration, timeBreakdown } from "../lib/exam-pacing";
import { seedFromText, shuffleWithSeed } from "../lib/shuffle";

export type ExamQuestion = {
  question: string;
  accept?: string[];
  answer: string;
  higherOnly?: boolean;
  choices?: string[];
  topicSlug: string;
  topicTitle: string;
};

type Status = "unanswered" | "correct" | "incorrect" | "selfMarked";
type QuestionState = { input: string; status: Status; revealed: boolean };
const EMPTY: QuestionState = { input: "", status: "unanswered", revealed: false };

function formatClock(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

export function MockExam({
  questions,
  subjectSlug,
  subjectName,
  colour,
  durationSeconds,
  // Both default to the ORIGINAL "{Subject} test" behaviour, unchanged —
  // added when the longer "past paper" mode needed its finish screen to
  // link back to ANOTHER past paper, not another quick test. Without an
  // override, finishing a 50-question past paper would land on a button
  // reading "Try another {subject} test" pointing at the short 20-question
  // version — a real, confusing bait-and-switch this component would have
  // shipped silently if the link had stayed hardcoded.
  retryHref = `/subjects/${subjectSlug}/exam`,
  retryLabel = `Try another ${subjectName} test`,
  calculator = false,
}: {
  questions: ExamQuestion[];
  subjectSlug: string;
  subjectName: string;
  colour: string;
  durationSeconds: number;
  retryHref?: string;
  retryLabel?: string;
  // True when any question in this set comes from a topic with sums in it —
  // worked out on the server by topicNeedsCalculator.
  calculator?: boolean;
}) {
  const [phase, setPhase] = useState<"intro" | "running" | "finished">("intro");
  const [secondsLeft, setSecondsLeft] = useState(durationSeconds);
  const [states, setStates] = useState<Record<number, QuestionState>>({});
  // Seconds into the test at which each question was FIRST answered — see
  // lib/exam-pacing.ts. State rather than a ref because the finish screen
  // reads it during render, and this codebase's React Compiler rules forbid
  // reading a ref during render.
  const [answeredAt, setAnsweredAt] = useState<Record<number, number>>({});
  const recorded = useRef<Set<number>>(new Set());
  // Whether the celebration overlay has been dismissed — not "is it
  // showing", which is derived below as `celebrating`. Tracking dismissal
  // rather than the shown/hidden state directly means there's no moment
  // that needs a `setState` call INSIDE an effect just to turn it on: the
  // overlay simply IS showing, automatically, the instant `phase` becomes
  // "finished", because `celebrating` is computed from both values on every
  // render rather than copied into its own state that has to be told to
  // catch up.
  const [dismissed, setDismissed] = useState(false);

  // ───────────────────────────────────────────────────────────────────────────
  // WHY MULTIPLE CHOICE OPTIONS ARE SHUFFLED HERE — see Practice.tsx's copy of
  // this comment for the full story. Short version: content is written with
  // the correct choice listed first, and nothing ever reordered it before
  // showing it on screen — so on almost every multiple-choice question on the
  // site, the right answer sat in position A. Spotted by Matthew after a mock
  // exam where picking "A" every time answered every question correctly.
  //
  // `useMemo` rather than the reset-during-render pattern Practice.tsx uses:
  // MockExam gets a brand new `questions` array every time the exam page is
  // visited (a fresh random pick — see that page's comment), it never reuses
  // one exam's question list for another, so there's no equivalent "topic
  // changed under me" case to guard against. Shuffling once when `questions`
  // is first seen is enough, and it stays stable for the rest of the exam
  // because the array reference doesn't change again after that.
  const shuffledChoices = useMemo(
    // Seeded from each question's own text, not Math.random() — the same
    // server/browser mismatch Practice.tsx had; see lib/shuffle.ts.
    () =>
      questions.map((q) =>
        q.choices ? shuffleWithSeed(q.choices, seedFromText(q.question)) : undefined,
      ),
    [questions],
  );

  // ⚠️ THE CLOCK ON THE WALL, NOT A COUNT OF TICKS. This used to take one off
  // every time a once-a-second timer fired. A browser slows those timers right
  // down in a hidden tab and stops them on a locked phone, so looking something
  // up in another tab nearly stopped the exam clock. Now it remembers when the
  // test ends, set on the click that starts it, and works out what is left.
  const endsAt = useRef(0);
  useEffect(() => {
    if (phase !== "running") return;

    const tick = () => {
      const left = Math.max(0, Math.ceil((endsAt.current - Date.now()) / 1000));
      setSecondsLeft(left);
      if (left === 0) setPhase("finished");
    };

    const interval = setInterval(tick, 1000);
    // Catch up the moment the tab is looked at again.
    document.addEventListener("visibilitychange", tick);

    return () => {
      clearInterval(interval);
      document.removeEventListener("visibilitychange", tick);
    };
  }, [phase]);

  function start() {
    endsAt.current = Date.now() + durationSeconds * 1000;
    setPhase("running");
  }

  const stateFor = (index: number) => states[index] ?? EMPTY;

  function update(index: number, changes: Partial<QuestionState>) {
    setStates((current) => ({
      ...current,
      [index]: { ...(current[index] ?? EMPTY), ...changes },
    }));

    // Stamp the moment a question is first committed — checked, picked, or its
    // model answer revealed. Typing leaves status "unanswered", so keystrokes
    // never count. The functional update keeps the FIRST stamp: a student who
    // edits and re-checks is not charged the time twice.
    if (changes.status && changes.status !== "unanswered") {
      const at = durationSeconds - secondsLeft;
      setAnsweredAt((current) => (index in current ? current : { ...current, [index]: at }));
    }
  }

  function check(index: number, question: ExamQuestion, given?: string) {
    const typed = given ?? stateFor(index).input;
    if (!typed.trim()) return;

    // Accents folded as a fallback, exactly as on a topic page — a student
    // without an ñ key must not lose a mark for their keyboard. The spelling
    // nudge lives on Practice, where there is teaching to do; a test says
    // nothing mid-question by design.
    const { correct: isCorrect } = markAnswer(typed, question.accept ?? []);
    update(index, { status: isCorrect ? "correct" : "incorrect", revealed: isCorrect });

    // Same "first attempt only" rule as Practice.tsx, and the same reason:
    // without it, pressing Check twice or holding Enter would inflate both
    // the count and the accuracy figure with repeats of one answer.
    if (!recorded.current.has(index)) {
      recorded.current.add(index);
      void recordAnswer(subjectSlug, question.topicSlug, isCorrect, question.question).catch(() => {});
    }
  }

  const markable = questions.filter((q) => q.accept).length;
  const correct = questions.filter(
    (q, i) => q.accept && stateFor(i).status === "correct",
  ).length;
  const wrongQuestions = questions
    .map((q, i) => ({ q, i }))
    .filter(({ q, i }) => q.accept && stateFor(i).status === "incorrect");

  // ───────────────────────────────────────────────────────────────────────────
  // THE SCORE IS OUT OF MARKS — see Practice.tsx for the same reasoning, and
  // lib/marks.ts for where the number comes from.
  //
  // ⚠️ THIS CHANGES WHAT GOES INTO THE DATABASE, and the history already there
  // means something slightly different. `recordTestCompletion` writes
  // score_correct / score_total, and every row written before today is a count
  // of QUESTIONS. Rows written from now on are MARKS.
  //
  // That was a real choice, not an oversight. The alternative — keep recording
  // question counts so the column stays one thing — would mean the number on
  // the finish screen and the number in Test Score History disagree, which is
  // worse: a student sees 34/58 and then finds 12/20 in their history for the
  // same test and has no way to tell which is their score. Both forms are
  // displayed as a fraction and a percentage, and a percentage of marks and a
  // percentage of questions are the same KIND of figure, so the history stays
  // readable across the boundary. What is genuinely lost is that the raw
  // "out of" jumps once, in September 2026.
  // ───────────────────────────────────────────────────────────────────────────
  const totalMarks = questions.reduce(
    (sum, q) => (q.accept ? sum + marksFor(subjectSlug, q) : sum),
    0,
  );
  // Marks answered so far, for the pace line — every committed question counts,
  // self-marked ones included, because the time spent on them was real.
  const questionMarks = questions.map((q) => marksFor(subjectSlug, q));
  const marksAnswered = questionMarks.reduce(
    (n, m, i) => (i in answeredAt ? n + m : n),
    0,
  );
  const livePace = pace(durationSeconds - secondsLeft, marksAnswered);
  const breakdown = timeBreakdown(questionMarks, answeredAt, durationSeconds, secondsLeft);
  const phaseAnswered = Object.keys(answeredAt).length;

  const earnedMarks = questions.reduce(
    (sum, q, i) =>
      q.accept && stateFor(i).status === "correct"
        ? sum + marksFor(subjectSlug, q)
        : sum,
    0,
  );

  // The topics that came up at all, in order of first appearance — used both
  // in the intro (so it's clear this isn't one topic) and, once finished, to
  // point at exactly what's worth revisiting.
  const uniqueTopics = Array.from(
    new Map(questions.map((q) => [q.topicSlug, q.topicTitle])).entries(),
  );

  // Whether the celebration overlay is actually showing right now — "the
  // exam just finished, AND nobody has dismissed it yet." Computed fresh on
  // every render instead of stored in its own state, so there's no moment
  // where something has to notice `phase` became "finished" and remember
  // to flip a separate flag — it's simply true the instant the condition
  // is, with nothing that can drift out of sync with it.
  const celebrating = phase === "finished" && !dismissed;

  // The one thing that genuinely can't be derived this way: telling the
  // server a test finished is a real network call, not a render-time
  // calculation, so it still needs an effect. Fires once, the moment the
  // exam finishes, however it finished — running out of time or clicking
  // "Finish now" both count.
  //
  // Placed here, after `correct`/`markable` are declared above, rather than
  // up near the other effects — the earlier ordering worked fine at runtime
  // (an effect only actually reads its closed-over variables once it runs,
  // well after the whole render has finished), but reading a variable before
  // its declaration in the file is exactly the kind of thing that becomes a
  // real bug the moment someone reorders the code around it, so it's worth
  // just not writing it that way.
  useEffect(() => {
    if (phase === "finished") {
      // Fire-and-forget, same pattern as recordAnswer above — a failed write
      // here should never stop the finish screen from showing. Records
      // against the subject as a whole (there's no single topic a whole test
      // belongs to), and is what the "completed a test in every subject"
      // badges — and now "Test score history" — read back.
      void recordTestCompletion(subjectSlug, earnedMarks, totalMarks).catch(() => {});
    }
    // NOT re-running this every time correct/markable tick up during the
    // exam: it should fire exactly once, the moment phase becomes
    // "finished", not on every answered question.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, subjectSlug]);

  if (phase === "intro") {
    return (
      <div className="rounded-3xl border border-white/60 bg-white/70 p-8 text-center shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-white/5">
        <h2 className="text-2xl font-bold tracking-tight">
          {questions.length} questions, {Math.round(durationSeconds / 60)}{" "}
          minutes
        </h2>
        {/* Says the rule out loud, because it is the whole point of the clock
            and the reason the question count now varies from test to test. */}
        <p className="mt-2 text-sm font-medium" style={{ color: colour }}>
          One minute per mark — the pace a real paper expects
        </p>
        <p className="mx-auto mt-3 max-w-prose opacity-70">
          Pulled from {uniqueTopics.length} different {subjectName} topics —
          not just one, so this is closer to what the real paper feels like.
          The clock starts the moment you click start, and you&apos;ll see as
          you go whether you&apos;re keeping pace. At the end it shows where
          your time went.
        </p>
        <button
          type="button"
          onClick={start}
          className="mt-6 rounded-xl px-6 py-3 text-base font-semibold text-white transition hover:opacity-90"
          style={{ backgroundColor: colour }}
        >
          Start the exam
        </button>
      </div>
    );
  }

  if (phase === "finished") {
    return (
      <div>
        {celebrating && (
          <Celebration
            message={
              totalMarks === 0
                ? "Test finished!"
                : earnedMarks / totalMarks >= 0.8
                  ? `${earnedMarks}/${totalMarks} marks — great work!`
                  : "Test finished!"
            }
            onDismiss={() => setDismissed(true)}
          />
        )}

        <div
          className="rounded-3xl p-8 text-center text-white shadow-sm"
          style={{ backgroundColor: colour }}
        >
          <p className="text-sm font-semibold uppercase tracking-wider opacity-80">
            {secondsLeft === 0 ? "Time's up" : "Exam finished"}
          </p>
          <p className="mt-2 text-5xl font-bold tabular-nums">
            {earnedMarks}/{totalMarks}
          </p>
          <p className="mt-1 opacity-85">
            {totalMarks > 0
              ? `${Math.round((earnedMarks / totalMarks) * 100)}% — ${correct} of ${markable} auto-marked questions right`
              : "No auto-marked questions in this set"}
          </p>
        </div>

        {/* ── Where the time went ─────────────────────────────────────────
            The other half of one minute per mark. The score says how many
            marks you got; this says how many you never had time to try, and
            which question cost you them. */}
        {(breakdown.overran.length > 0 || breakdown.unansweredCount > 0) ? (
          <div className="mt-6 rounded-2xl border border-white/60 bg-white/70 p-6 shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-white/5">
            <h3 className="font-semibold">Where your time went</h3>
            <p className="mt-1 text-sm opacity-60">
              At one minute per mark — the pace a real paper expects.
            </p>

            {breakdown.ranOut && (
              <p className="mt-4 rounded-xl bg-amber-500/10 px-4 py-3 text-sm">
                <strong className="font-semibold">You ran out of time</strong> with{" "}
                {breakdown.unansweredCount} question{breakdown.unansweredCount === 1 ? "" : "s"}{" "}
                and <span className="tabular-nums">{breakdown.unansweredMarks}</span> mark
                {breakdown.unansweredMarks === 1 ? "" : "s"} still to try.
                {breakdown.overran.length > 0 &&
                  " The questions below are where that time went."}
              </p>
            )}
            {!breakdown.ranOut && breakdown.unansweredCount > 0 && (
              <p className="mt-4 text-sm opacity-75">
                You finished with {breakdown.unansweredCount} question
                {breakdown.unansweredCount === 1 ? "" : "s"} ({breakdown.unansweredMarks} mark
                {breakdown.unansweredMarks === 1 ? "" : "s"}) unanswered.
              </p>
            )}

            {breakdown.overran.length > 0 && (
              <ul className="mt-4 space-y-2">
                {breakdown.overran.slice(0, 4).map((o) => (
                  <li
                    key={o.index}
                    className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 rounded-xl border border-black/10 px-4 py-2.5 text-sm dark:border-white/15"
                  >
                    <span>
                      <span className="font-semibold">Question {o.index + 1}</span>{" "}
                      <span className="opacity-60">
                        ({o.marks} mark{o.marks === 1 ? "" : "s"})
                      </span>
                    </span>
                    <span className="tabular-nums">
                      {spokenDuration(o.seconds)}{" "}
                      <span className="opacity-60">
                        — about {o.ratio >= 1.95 ? `${Math.round(o.ratio)}×` : "double"} its share
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            )}

            {/* Honest about what the number is. The test shows every question
                at once, so the site cannot know which one you were LOOKING at —
                only when each answer went down. */}
            <p className="mt-3 text-xs opacity-50">
              Time is counted between your answers, so if you skipped around it
              lands on whichever question you answered next.
            </p>
          </div>
        ) : phaseAnswered > 0 ? (
          <p className="mt-6 text-center text-sm text-green-700 dark:text-green-400">
            Good pacing — nothing took much more than its marks were worth.
          </p>
        ) : null}

        {wrongQuestions.length > 0 && (
          <div className="mt-6 rounded-2xl border border-white/60 bg-white/70 p-6 shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-white/5">
            {/* ⚠️ A typed answer marked wrong is locked and says only "Not
                quite", so without this the right answer was never shown, not
                even after the test. */}
            <h3 className="font-semibold">What you got wrong</h3>
            <ul className="mt-4 space-y-3">
              {wrongQuestions.map(({ q, i }) => (
                <li key={i} className="rounded-xl border border-black/10 px-4 py-3 text-sm dark:border-white/15">
                  <p className="whitespace-pre-line font-medium">
                    {i + 1}. {q.question}
                  </p>
                  <p className="mt-1.5 break-words opacity-70">You put: {stateFor(i).input}</p>
                  <p className="mt-1.5 whitespace-pre-line">{q.answer}</p>
                </li>
              ))}
            </ul>

            <h3 className="mt-6 font-semibold">Worth revisiting</h3>
            <p className="mt-1 text-sm opacity-60">
              Topics behind the questions you got wrong.
            </p>
            <ul className="mt-4 space-y-2">
              {Array.from(
                new Map(
                  wrongQuestions.map(({ q }) => [q.topicSlug, q.topicTitle]),
                ).entries(),
              ).map(([slug, title]) => (
                <li key={slug}>
                  <Link
                    href={`/subjects/${subjectSlug}/${slug}`}
                    className="min-h-11 flex items-center justify-between rounded-xl border border-black/10 px-4 py-2.5 text-sm font-medium transition hover:bg-black/5 dark:border-white/15 dark:hover:bg-white/10"
                  >
                    {title}
                    <span aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href={retryHref}
            className="rounded-xl px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
            style={{ backgroundColor: colour }}
          >
            {retryLabel}
          </Link>
          <Link
            href={`/subjects/${subjectSlug}`}
            className="rounded-xl border border-black/10 px-5 py-3 text-sm font-semibold transition hover:bg-black/5 dark:border-white/15 dark:hover:bg-white/10"
          >
            Back to {subjectName}
          </Link>
        </div>
      </div>
    );
  }

  // phase === "running"
  return (
    <div>
      {/* Sticks to the top so the time remaining is visible without
          scrolling back up — the one thing about a timed exam that matters
          more than anything else on the page. */}
      <div
        className="sticky top-0 z-10 -mx-6 mb-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-white/60 bg-white/90 px-6 py-3 backdrop-blur-sm dark:border-white/10 dark:bg-neutral-900/90 sm:rounded-2xl sm:border sm:mx-0"
        style={{ borderColor: secondsLeft <= 60 ? "#dc2626" : undefined }}
      >
        <span className="text-sm font-medium opacity-70">
          {correct + wrongQuestions.length}/{markable} answered ·{" "}
          {earnedMarks}/{totalMarks} marks
        </span>
        {/* One minute per mark, live. Announced politely rather than shown
            silently, but only when it CHANGES — see the dead band in
            exam-pacing.ts, which is what stops it chattering. */}
        <span
          role="status"
          aria-live="polite"
          className={`whitespace-nowrap text-sm font-semibold tabular-nums ${
            livePace.tone === "warn"
              ? "text-amber-700 dark:text-amber-400"
              : livePace.tone === "good"
                ? "text-green-700 dark:text-green-400"
                : "opacity-70"
          }`}
          title="One minute per mark: the time you have used, against the marks you have answered"
        >
          {livePace.label}
        </span>
        <span
          className={`text-xl font-bold tabular-nums ${
            secondsLeft <= 60 ? "text-red-600 dark:text-red-400" : ""
          }`}
          style={{ color: secondsLeft <= 60 ? undefined : colour }}
        >
          {formatClock(secondsLeft)}
        </span>
        {calculator && <Calculator colour={colour} mascot={getSubject(subjectSlug)?.mascot} />}
        <button
          type="button"
          onClick={() => setPhase("finished")}
          className="min-h-11 whitespace-nowrap rounded-lg border border-black/10 px-3.5 py-1.5 text-sm font-medium transition hover:bg-black/5 dark:border-white/15 dark:hover:bg-white/10"
        >
          Finish now
        </button>
      </div>

      <ol className="space-y-3">
        {questions.map((item, index) => {
          const state = stateFor(index);
          const autoMarked = Boolean(item.accept);
          // The shuffled DISPLAY order — see the comment on
          // `shuffledChoices` above. `item.choices` still guards whether
          // this is a multiple choice question at all.
          const choices = shuffledChoices[index];

          return (
            <li
              key={`${item.topicSlug}-${item.question}`}
              className="rounded-2xl border border-white/60 bg-white/70 p-5 shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-white/5"
            >
              <div className="flex gap-4">
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white"
                  style={{ backgroundColor: colour }}
                >
                  {index + 1}
                </span>

                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wider opacity-45">
                    {item.topicTitle}
                  </p>
                  {item.higherOnly && (
                    <p className="mb-2 mt-1.5">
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
                  <p className="mt-1 whitespace-pre-line font-medium leading-relaxed">
                    {item.question}
                    <MarkTariff marks={marksFor(subjectSlug, item)} />
                  </p>

                  {autoMarked ? (
                    <>
                      {item.choices ? (
                        <div className="mt-3 grid gap-2 sm:grid-cols-2">
                          {choices!.map((option, optionIndex) => {
                            const picked = state.input === option;
                            const answered = state.status !== "unanswered";
                            const isRight = (item.accept ?? []).some(
                              (valid) => normalise(valid) === normalise(option),
                            );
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
                                // 43px on an iPhone SE, same as Practice — see
                                // the note there. The answer buttons in a
                                // timed test are if anything tapped faster.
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
                                <span aria-hidden="true" className="mt-px font-semibold opacity-45">
                                  {"ABCDEF"[optionIndex]}
                                </span>
                                <span className="min-w-0 flex-1">{option}</span>
                                {show && (
                                  <span aria-hidden="true" className="font-bold">
                                    {isRight ? "✓" : "✗"}
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      ) : (
                        // ── Locked after the first check, same reasoning as
                        // multiple choice above — found in the 2026-08-25
                        // deep bug hunt. This used to stay editable forever:
                        // `onChange` reset `status` back to "unanswered" on
                        // every keystroke, and `check()` re-evaluated and
                        // overwrote `status` on every subsequent press with
                        // no gate. `correct`/`markable` below (and the score
                        // handed to recordTestCompletion when the exam
                        // finishes) read straight off `status`, so a wrong
                        // first answer could be edited and re-checked until
                        // it read "correct" — inflating both the on-screen
                        // tally and the score PERMANENTLY WRITTEN to the
                        // database, not just this session's display. Practice.tsx
                        // deliberately allows this (documented there: only the
                        // first attempt is ever recorded, later ones are a
                        // free-form retry aid) — but a mock exam's own score
                        // is read live off this same status, so here it has to
                        // behave like a real exam: one shot per question.
                        <div className="mt-3 flex flex-wrap gap-2">
                          <AnswerBox
                            value={state.input}
                            disabled={state.status !== "unanswered"}
                            onChange={(input) => update(index, { input, status: "unanswered" })}
                            onSubmit={() => check(index, item)}
                            ariaLabel={`Answer to question ${index + 1}`}
                          />
                          <button
                            type="button"
                            disabled={state.status !== "unanswered"}
                            onClick={() => check(index, item)}
                            className="inline-flex items-center justify-center min-h-11 rounded-lg px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-55"
                            style={{ backgroundColor: colour }}
                          >
                            Check
                          </button>
                        </div>
                      )}

                      {state.status === "correct" && (
                        <p role="status" className="mt-3 font-semibold text-green-700 dark:text-green-400">
                          ✓ Correct
                        </p>
                      )}
                      {state.status === "incorrect" && (
                        <p role="status" className="mt-3 font-semibold text-red-700 dark:text-red-400">
                          {/* Both kinds are locked after one attempt in a
                              mock exam (see the free-text input's comment
                              above), so neither wording invites a retry. */}
                          ✗ Not quite
                        </p>
                      )}
                    </>
                  ) : (
                    !state.revealed && (
                      <button
                        type="button"
                        onClick={() => update(index, { revealed: true, status: "selfMarked" })}
                        className="mt-3 rounded-lg border border-black/10 px-3.5 py-2 text-sm font-medium transition hover:bg-black/5 dark:border-white/15 dark:hover:bg-white/10"
                      >
                        Show model answer
                      </button>
                    )
                  )}

                  {state.revealed && (
                    <div className="mt-3 rounded-xl px-4 py-3" style={{ backgroundColor: `${colour}14` }}>
                      <p className="text-xs font-semibold uppercase tracking-wider opacity-50">
                        {autoMarked ? "Answer" : "Model answer — mark your own"}
                      </p>
                      <p className="mt-1 whitespace-pre-line leading-relaxed opacity-85">{item.answer}</p>
                    </div>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="mt-6 flex justify-center">
        <button
          type="button"
          onClick={() => setPhase("finished")}
          className="rounded-xl px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
          style={{ backgroundColor: colour }}
        >
          Finish exam
        </button>
      </div>
    </div>
  );
}
