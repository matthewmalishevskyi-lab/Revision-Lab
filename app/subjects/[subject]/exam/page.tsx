import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MockExam, type ExamQuestion } from "../../../components/MockExam";
import { MascotDisplay } from "../../../components/MascotDisplay";
import { SiteHeader } from "../../../components/SiteHeader";
import {
  collectQuestionPool,
  normalizeQueryValue,
  pickToMarkBudget,
  secondsAtOneMinutePerMark,
} from "../../../lib/examPool";
import { shuffle } from "../../../lib/shuffle";
import { viewerHiddenTopics } from "../../../lib/viewer-boards";
import { getSubject, type YearGroup } from "../../../lib/subjects";
import { topicNeedsCalculator } from "../../../lib/calculator-topics";

// A STATIC segment ("exam") living alongside the DYNAMIC one ([topic]) in the
// same folder. Next.js checks static segments first, so /subjects/maths/exam
// reaches this file rather than being treated as topic slug "exam" — the same
// pattern /subjects/science already uses to beat the [subject] page one level
// up. No topic is allowed to be slugged "exam" for exactly this reason.
//
// Deliberately no generateStaticParams here, unlike its sibling pages. This
// page needs a FRESH random set of questions on every visit — that's the
// whole point of "another mock exam" — and a statically pre-rendered page
// would freeze on whichever questions were picked at build time. See
// `dynamic = "force-dynamic"` below. Reading the year checkboxes back out of
// the URL (searchParams) has the same effect: every different combination of
// ticked years is its own URL, so there's no one fixed page to cache here
// either.

export const dynamic = "force-dynamic";

// ⚠️ A MARK BUDGET, NOT A QUESTION COUNT — see "ONE MINUTE PER MARK" in
// lib/examPool.ts. This was 20 questions in a fixed 20 minutes, which after
// September's harder questions meant a median 46 marks in 20 minutes for
// Physics: more than twice a real paper's pace. The test keeps its identity
// as a quick twenty-minute sitting by filling 20 MARKS of questions instead,
// so the number of questions varies (fewer when they are harder) and the
// clock is exactly one minute per mark. The long, paper-length sitting is the
// past paper; this is the short one, and it should stay short.
const MARK_BUDGET = 20;
const QUESTION_COUNT = MARK_BUDGET; // used in the page description only

type Props = {
  params: Promise<{ subject: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { subject: slug } = await params;
  const subject = getSubject(slug);
  if (!subject) return { title: "Not found" };

  return {
    title: `${subject.name} test`,
    description: `A timed, mixed-topic practice set for GCSE ${subject.name} — ${QUESTION_COUNT} marks in ${QUESTION_COUNT} minutes, at one minute per mark like the real exam.`,
    // A fresh random set every visit means there's no one stable page for a
    // search engine to index — the same reasoning that keeps the dashboard
    // and login pages out of search results, just for a different cause.
    robots: { index: false, follow: true },
  };
}

// collectQuestionPool and normalizeQueryValue now live in lib/examPool.ts —
// pulled out from here once the past-paper page needed the exact same
// logic, rather than left as a second copy that could quietly drift from
// this one.

export default async function ExamPage({ params, searchParams }: Props) {
  const { subject: slug } = await params;
  const subject = getSubject(slug);
  if (!subject) notFound();

  const query = await searchParams;

  // The setup form below always submits a hidden "configured" field, ticked
  // boxes or not. That's how this page tells "hasn't chosen yet — show the
  // form" apart from "chose zero years" — an ordinary unticked checkbox
  // doesn't appear in the URL at all, so without this the two cases would
  // look identical.
  const configured = normalizeQueryValue(query.configured).includes("1");
  const selectedYears = normalizeQueryValue(query.years);
  const availableYears = subject.years.map((group) => group.year);

  // Only actually build a set of questions once the form has been
  // submitted — before that there's nothing to show yet but the form
  // itself, so there's no point doing the work.
  let yearsToInclude: YearGroup[] = [];
  let questions: ExamQuestion[] = [];
  if (configured) {
    yearsToInclude = subject.years.filter((group) =>
      selectedYears.includes(group.year),
    );
    // Only topics on the student's exam board — see lib/examBoards.ts.
    const pool = collectQuestionPool(subject.slug, yearsToInclude, await viewerHiddenTopics());
    questions = pickToMarkBudget(shuffle(pool), subject.slug, MARK_BUDGET, undefined, 0.25);
  }

  return (
    <main className="mx-auto w-full max-w-4xl px-6 py-8">
      <SiteHeader greeting={false} />

      <nav className="mt-8 flex flex-wrap items-center gap-2 text-sm opacity-60">
        <Link href="/" className="hover:underline">
          Home
        </Link>
        <span aria-hidden="true">›</span>
        <Link href={`/subjects/${subject.slug}`} className="hover:underline">
          {subject.name}
        </Link>
        <span aria-hidden="true">›</span>
        <span>Test</span>
      </nav>

      <section
        className="mt-6 flex items-center gap-5 overflow-hidden rounded-3xl px-8 py-8 text-white shadow-[0_20px_50px_-30px_rgba(22,24,43,0.5)]"
        style={{ backgroundImage: subject.gradient }}
      >
        <MascotDisplay
          mascot={subject.mascot}
          className="h-20 shrink-0 drop-shadow-[0_6px_10px_rgba(0,0,0,0.3)]"
        />
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider opacity-80">
            {subject.name}
          </p>
          <h1 className="text-4xl font-bold tracking-tight">
            {subject.name} test
          </h1>
        </div>
      </section>

      <div className="mt-8">
        {!configured ? (
          // Step one: pick which years to include. A plain HTML form with
          // `method="get"` — no client-side JavaScript needed, since
          // submitting it just reloads this same page with the ticked boxes
          // turned into a query string, which the code above reads straight
          // back out.
          <form
            method="get"
            className="rounded-3xl border border-white/60 bg-white/70 p-8 shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-white/5"
          >
            <h2 className="text-xl font-bold">Set up your test</h2>
            <p className="mt-1 opacity-70">
              Tick which parts to include. Leave everything ticked for a full
              mixed test across all of {subject.name}, or untick some to
              focus on just what you&apos;re revising right now.
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              {availableYears.map((year) => (
                <label
                  key={year}
                  className="min-h-11 flex cursor-pointer items-center gap-2 rounded-xl border border-white/60 bg-white/60 px-4 py-2.5 text-sm font-medium shadow-sm transition hover:bg-white dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
                >
                  <input
                    type="checkbox"
                    name="years"
                    value={year}
                    defaultChecked
                    className="h-4 w-4"
                    style={{ accentColor: subject.accent }}
                  />
                  {year}
                </label>
              ))}
            </div>

            <input type="hidden" name="configured" value="1" />

            <button
              type="submit"
              className="min-h-11 mt-6 inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
              style={{ backgroundColor: subject.accent }}
            >
              Start test
              <span aria-hidden="true">→</span>
            </button>
          </form>
        ) : yearsToInclude.length === 0 ? (
          <div className="rounded-3xl border border-white/60 bg-white/70 p-8 text-center shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-white/5">
            <p className="opacity-70">
              You didn&apos;t tick any years, so there&apos;s nothing to
              build a test from.
            </p>
            <Link
              href={`/subjects/${subject.slug}/exam`}
              className="inline-flex items-center justify-center min-h-11 mt-4 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Choose again
            </Link>
          </div>
        ) : questions.length === 0 ? (
          <div className="rounded-3xl border border-white/60 bg-white/70 p-8 text-center shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-white/5">
            <p className="opacity-70">
              No practice questions have been written for the year(s) you
              picked yet, so there&apos;s nothing to build an exam from.
              Check back once some topics have content, or choose a
              different year.
            </p>
            <Link
              href={`/subjects/${subject.slug}/exam`}
              className="inline-flex items-center justify-center min-h-11 mt-4 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Choose again
            </Link>
          </div>
        ) : (
          <>
            <Link
              href={`/subjects/${subject.slug}/exam`}
              className="mb-4 inline-block text-sm opacity-60 hover:underline hover:opacity-100"
            >
              ← Change what is included
            </Link>
            <MockExam
              calculator={questions.some((q) => topicNeedsCalculator(subject.slug, q.topicSlug))}
              questions={questions}
              subjectSlug={subject.slug}
              subjectName={subject.name}
              colour={subject.accent}
              durationSeconds={secondsAtOneMinutePerMark(questions, subject.slug)}
            />
          </>
        )}
      </div>
    </main>
  );
}
