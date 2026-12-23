// "Bring back the questions you got wrong": the schedule, the reader, the
// delete, and the wiring — without a real database.
//
// ⚠️ WHAT THIS GUARDS, AND WHY EACH PART IS HERE.
//   - foldQuestion is the whole feature. A question you got right first time
//     must never enter the list, or it fills with things nobody needs and the
//     genuine mistakes drown.
//   - getDueQuestions reads newest-first and REVERSES. flashcard-review.ts
//     shipped without the reverse once; the check below would fail if this
//     one ever did the same, because it is built on a history where the two
//     orders give different answers.
//   - The table may not exist yet. Every path must degrade to "nothing to
//     show", and deleting must not report failure for rows that never existed.

import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createRequire } from "node:module";

const require_ = createRequire(import.meta.url);
const out = mkdtempSync(join(tmpdir(), "question-review-check-"));
let checks = 0, failures = 0;
function expect(ok, message) {
  checks += 1;
  if (!ok) { failures += 1; console.error(`  FAIL: ${message}`); }
}

const MIN = 60 * 1000, HOUR = 60 * MIN, DAY = 24 * HOUR;

try {
  execFileSync(process.execPath, [
    "node_modules/typescript/bin/tsc",
    "app/lib/question-review.ts", "app/lib/revisit.ts", "app/lib/progress.ts", "app/lib/quiz.ts",
    "--outDir", out, "--module", "commonjs", "--target", "es2020",
    "--moduleResolution", "node", "--skipLibCheck", "--jsx", "preserve", "--strict", "--esModuleInterop",
  ], { stdio: "inherit" });

  // Configured BEFORE the module loads: it reads the environment once, at the
  // top, exactly as it does on Vercel.
  process.env.SUPABASE_URL = "https://fake.supabase.test";
  process.env.SUPABASE_SERVICE_ROLE_KEY = "sb_secret_fake";
  const calls = [];
  let respond = () => new Response("[]", { status: 200 });
  globalThis.fetch = async (url, init = {}) => {
    calls.push({ url: String(url), method: init.method ?? "GET", body: init.body });
    return respond(String(url), init);
  };

  const qr = require_(join(out, "question-review.js"));
  const { buildRevisitSet, MAX_REVISIT } = require_(join(out, "revisit.js"));
  const { TOPIC_CONTENT } = require_(join(out, "content", "index.js"));
  const { foldQuestion, MAX_BOX } = qr;

  // ── foldQuestion ──────────────────────────────────────────────────────────
  const ev = (...xs) => xs.map(([c, at]) => ({ correct: c, at }));
  expect(!foldQuestion([]).everWrong, "an empty history counts as wrong");
  expect(!foldQuestion(ev([true, 0], [true, DAY], [true, 2 * DAY])).everWrong,
    "a question only ever answered correctly entered the list — it would drown the real mistakes");
  {
    const s = foldQuestion(ev([true, 0], [true, DAY], [false, 2 * DAY]));
    expect(s.everWrong && s.box === 1, "a first mistake does not start at box 1");
    expect(s.dueAt === 2 * DAY + 10 * MIN, `a fresh mistake is due ${(s.dueAt - 2 * DAY) / MIN} min later, not 10`);
  }
  {
    // Right answers BEFORE the first mistake must not climb anything.
    const s = foldQuestion(ev([true, 0], [true, 1], [true, 2], [false, 3], [true, 4]));
    expect(s.box === 2, `right answers before the first mistake were counted: box ${s.box}, expected 2`);
    expect(s.dueAt === 4 + DAY, "box 2 is not a day");
  }
  {
    const hist = [[false, 0]];
    for (let i = 1; i <= 12; i++) hist.push([true, i * DAY]);
    const s = foldQuestion(ev(...hist));
    expect(s.box === MAX_BOX, `twelve right in a row climbed to box ${s.box}, not the top (${MAX_BOX})`);
    expect(s.dueAt === 12 * DAY + 16 * DAY, "the top box is not 16 days — it must come back, not retire");
  }
  {
    const s = foldQuestion(ev([false, 0], [true, 1], [true, 2], [true, 3], [false, 4]));
    expect(s.box === 1, `a wrong answer from box 4 fell to box ${s.box}, not all the way back to 1`);
  }
  {
    // Same intervals as flashcards, on purpose — see the file's header.
    const fc = readFileSync("app/lib/flashcard-review.ts", "utf8");
    const qs = readFileSync("app/lib/question-review.ts", "utf8");
    const intervals = (src) => (src.match(/BOX_INTERVALS_MS = \[([\s\S]*?)\];/)?.[1] ?? "").replace(/\/\/.*$/gm, "").replace(/\s+/g, "");
    expect(intervals(fc) !== "" && intervals(fc) === intervals(qs),
      "question review and flashcards now use different intervals — two answers to 'when will I see this again'");
  }

  // ── A real question to test against ───────────────────────────────────────
  let real = null;
  for (const [key, content] of Object.entries(TOPIC_CONTENT)) {
    const qs = (content.practice ?? []).filter((q) => q.accept);
    if (key.startsWith("maths/") && qs.length >= 8) { real = { key, qs }; break; }
  }
  expect(real !== null, "no maths topic with eight auto-marked questions — the checks below cannot run");
  const [subject, topic] = real.key.split("/");
  const Q = real.qs.map((q) => q.question);

  // ── getDueQuestions ───────────────────────────────────────────────────────
  const NOW = Date.UTC(2026, 8, 21, 12);
  const row = (question, correct, ago) => ({
    subject, topic, question, correct, created_at: new Date(NOW - ago).toISOString(),
  });
  // Written OLDEST first here, then reversed to match what PostgREST returns
  // for order=created_at.desc.
  const history = [
    row(Q[0], false, 3 * DAY), row(Q[0], true, 2 * DAY),    // box 2, due 1 day ago    → due
    row(Q[1], false, 3 * DAY), row(Q[1], true, 1 * HOUR),   // box 2, due in 23 hours  → not due
                                                             // (reversed wrongly: box 1, due → the reverse bug)
    row(Q[2], true, 5 * DAY), row(Q[2], true, 4 * DAY),     // never wrong             → never listed
    row(Q[3], false, 20 * MIN),                             // box 1, due 10 min ago   → due, most overdue? no
    row("A question that has since been reworded", false, 5 * DAY), // gone from content → skipped
  ];
  respond = () => new Response(JSON.stringify([...history].reverse()), { status: 200 });
  calls.length = 0;
  const due = await qr.getDueQuestions("user-1", NOW);
  const dueQs = due.map((d) => d.question);
  expect(dueQs.includes(Q[0]), "an overdue wrong question was not listed");
  expect(!dueQs.includes(Q[1]), "a question answered right an hour ago is due already — the newest-first rows were not reversed");
  expect(!dueQs.includes(Q[2]), "a question never answered wrong was listed");
  expect(dueQs.includes(Q[3]), "a mistake from twenty minutes ago is not back after ten");
  expect(!dueQs.includes("A question that has since been reworded"), "a question no longer in the content was listed");
  expect(dueQs.indexOf(Q[0]) < dueQs.indexOf(Q[3]), "not most-overdue first");
  expect(calls[0]?.url.includes("order=created_at.desc"), "not read newest-first — a heavy user's recent history would be the part cut off");
  expect(calls[0]?.url.includes("user_id=eq.user-1"), "the read is not scoped to the user");

  // ── More than 1,000 rows (bug check 2026-12-23) ───────────────────────────
  // A fake database that behaves like the real one: at most 1,000 rows a
  // request, WHATEVER the limit says. Everything that reads a history has to
  // survive it. Before readPages.ts, all of these fell short in silence.
  {
    const capped = (table) => (url) => {
      const q = new URL(url).searchParams;
      let rows = table;
      const kind = q.get("kind");
      if (kind === "eq.time") rows = rows.filter((r) => r.kind === "time");
      if (kind === "neq.time") rows = rows.filter((r) => r.kind !== "time");
      const offset = Number(q.get("offset") ?? 0), limit = Math.min(1000, Number(q.get("limit") ?? 1000));
      return new Response(JSON.stringify(rows.slice(offset, offset + limit)), { status: 200 });
    };
    const at = (i) => new Date(NOW - i * MIN).toISOString();

    // One mistake, then 1,500 right answers to other questions.
    respond = capped([
      ...Array.from({ length: 1500 }, (_, i) => ({ subject, topic, question: Q[1], correct: true, created_at: at(i) })),
      { subject, topic, question: Q[0], correct: false, created_at: at(9000) },
    ]);
    expect((await qr.getDueQuestions("heavy", NOW)).some((d) => d.question === Q[0]),
      "a mistake more than 1,000 answers ago was forgotten — the read stopped at one page");

    // 1,300 answers buried under 3,000 minutes of study time, all newer.
    const progress = require_(join(out, "progress.js"));
    respond = (url) => url.includes("/activity?") ? capped([
      ...Array.from({ length: 3000 }, (_, i) => ({ subject, topic, kind: "time", correct: null, seconds: 60, score_correct: null, score_total: null, created_at: at(i) })),
      ...Array.from({ length: 1300 }, (_, i) => ({ subject, topic, kind: "practice", correct: true, seconds: null, score_correct: null, score_total: null, created_at: at(3000 + i) })),
    ])(url) : new Response("[]", { status: 200 });
    const p = await progress.getProgress("heavy");
    expect(p.totalQuestions === 1300, `1,300 answers counted as ${p.totalQuestions} — study time or the 1,000-row cap pushed them out, so XP goes backwards`);
    expect(p.badges.find((b) => b.id === "marathon-reviser")?.earned === true, "50 hours of revising did not earn the 10-hour badge");

    // A whole year group in one live quiz: 60 players, 20 questions.
    const quiz = require_(join(out, "quiz.js"));
    respond = (url) => url.includes("/quiz_answers?") ? capped(Array.from({ length: 1200 }, (_, i) => ({
      session_code: "123456", player_id: `p${Math.floor(i / 20)}`, question_index: i % 20, choice_index: 0, correct: true, points: 500, answered_at: at(0),
    })))(url) : new Response("[]", { status: 200 });
    expect((await quiz.getSessionAnswers("123456")).length === 1200, "a 60-player quiz lost answers past the first 1,000, so its scores are wrong");

    // Two phones revealing the same question: the slower one must not reveal
    // the next question. The write has to name the exact point it is leaving.
    calls.length = 0;
    respond = () => new Response(null, { status: 204 });
    await quiz.autoRevealIfExpired({ code: "123456", status: "question", currentIndex: 3, questionSeconds: 20, phaseStartedAt: new Date(Date.now() - 60000).toISOString() });
    expect(calls[0]?.method === "PATCH" && calls[0].url.includes("status=eq.question") && calls[0].url.includes("current_index=eq.3"),
      "a late reveal is not tied to its own question — it could show the answer to the next one");
    respond = () => new Response("[]", { status: 200 });
  }
  // The clocks must read the wall, not count ticks a hidden tab does not get.
  for (const f of ["app/components/MockExam.tsx", "app/components/FocusTimer.tsx"]) {
    const src = readFileSync(f, "utf8");
    expect(/endsAt\.current - Date\.now\(\)/.test(src) && !/current - 1\b/.test(src), `${f} counts ticks again — its clock crawls in a background tab`);
  }

  const quiet = console.error; console.error = () => {};
  respond = () => new Response('{"code":"PGRST205"}', { status: 404 });
  expect((await qr.getDueQuestions("user-1", NOW)).length === 0, "a missing table did not degrade to an empty list");
  respond = () => { throw new Error("network down"); };
  expect((await qr.getDueQuestions("user-1", NOW)).length === 0, "a network failure threw instead of giving an empty list");
  console.error = quiet;

  // ── recordQuestionReview never throws ─────────────────────────────────────
  {
    let threw = false;
    const origError = console.error; console.error = () => {};
    try { await qr.recordQuestionReview({ userId: "u", subject, topic, question: Q[0], correct: false }); }
    catch { threw = true; }
    respond = () => new Response('{"code":"PGRST205"}', { status: 404 });
    try { await qr.recordQuestionReview({ userId: "u", subject, topic, question: Q[0], correct: false }); }
    catch { threw = true; }
    console.error = origError;
    expect(!threw, "a refused review insert threw — it would take the student's recorded answer down with it");
  }

  // ── deleteAllQuestionReviews ──────────────────────────────────────────────
  {
    const origError = console.error; console.error = () => {};
    calls.length = 0;
    respond = () => new Response(null, { status: 204 });
    expect(await qr.deleteAllQuestionReviews("a b&c") === true, "a successful delete reported failure");
    expect(calls[0]?.method === "DELETE", "the delete is not a DELETE");
    expect(calls[0]?.url.includes("user_id=eq.a%20b%26c"), "the user id is not encoded — a crafted id could widen the filter");
    respond = () => new Response('{"code":"PGRST205","message":"Could not find the table"}', { status: 404 });
    expect(await qr.deleteAllQuestionReviews("u") === true,
      "a missing table reported failure — every 'delete my progress' would say some history survived when none existed");
    respond = () => new Response('{"message":"boom"}', { status: 500 });
    expect(await qr.deleteAllQuestionReviews("u") === false, "a genuinely refused delete reported success");
    console.error = origError;
  }

  // ── buildRevisitSet ───────────────────────────────────────────────────────
  {
    const many = Q.slice(0, 8).map((question, i) => ({ subjectSlug: subject, topicSlug: topic, question, box: 1, dueAt: i }));
    const set = buildRevisitSet(many, "2026-09-21");
    expect(set.questions.length === MAX_REVISIT, `${set.questions.length} revisit questions, not capped at ${MAX_REVISIT}`);
    expect(set.questions.every((q, i) => q.question === Q[i]), "revisit order is not most-overdue first");
    expect(set.questions.every((q) => !q.selfMarked && q.accept?.length), "a revisit question cannot be marked");
    const skip = buildRevisitSet(many, "2026-09-21", new Set([Q[0], Q[1]]));
    expect(!skip.questions.some((q) => q.question === Q[0] || q.question === Q[1]),
      "a question already in today's set is asked again above it");
    expect(skip.questions.length === MAX_REVISIT, "skipping duplicates left the revisit list short when more were due");
    expect(buildRevisitSet([], "2026-09-21").questions.length === 0, "an empty due list produced questions");
    const ghost = buildRevisitSet([{ subjectSlug: subject, topicSlug: topic, question: "gone", box: 1, dueAt: 0 }], "d");
    expect(ghost.questions.length === 0, "a question missing from the content was turned into a revisit question");

    // ⚠️ Bug check 2026-11-12, three named cases.
    // 1. An open-ended miss (recorded before such questions lost their Check)
    //    must not come back auto-marked — "teacher" was called wrong again.
    const ustedHit = Object.entries(TOPIC_CONTENT).flatMap(([k, c]) => (c.practice ?? []).map((p) => ({ k, p }))).find(({ p }) => /usted instead of t/i.test(p.question));
    expect(ustedHit, "the founding open-ended question (usted instead of tú) has gone missing — pick another case");
    if (ustedHit) {
      const [sub, top] = ustedHit.k.split("/");
      const open = buildRevisitSet([{ subjectSlug: sub, topicSlug: top, question: ustedHit.p.question, box: 1, dueAt: 0 }], "d");
      expect(open.questions.length === 0, "an open-ended question came back in Revisit your mistakes, auto-marked");
    }
    // 2. A topic off the student's exam board stays off the revisit list too.
    const offBoard = buildRevisitSet(many, "d", new Set(), new Set([`${subject}/${topic}`]));
    expect(offBoard.questions.length === 0, "a mistake from a topic hidden by the student's exam board came back");
    // 3. Choices are shuffled, seeded, the way Practice shows them — not in
    //    content order, where the right answer is option A 39% of the time.
    const mcq = Object.entries(TOPIC_CONTENT).flatMap(([k, c]) => (c.practice ?? []).filter((p) => p.choices?.length === 4 && p.accept).map((p) => ({ k, p }))).slice(0, 400);
    let moved = 0, same = true;
    for (const { k, p } of mcq) {
      const [sub, top] = k.split("/");
      const a = buildRevisitSet([{ subjectSlug: sub, topicSlug: top, question: p.question, box: 1, dueAt: 0 }], "d").questions[0];
      const b = buildRevisitSet([{ subjectSlug: sub, topicSlug: top, question: p.question, box: 1, dueAt: 0 }], "d").questions[0];
      if (!a) continue;
      if (a.choices.join("|") !== p.choices.join("|")) moved++;
      if (a.choices.join("|") !== b.choices.join("|")) same = false;
      expect([...a.choices].sort().join("|") === [...p.choices].sort().join("|"), `shuffling lost or changed a choice on "${p.question.slice(0, 40)}"`);
    }
    expect(moved > mcq.length / 2, `only ${moved} of ${mcq.length} revisit questions had their choices shuffled`);
    expect(same, "the revisit shuffle is not seeded — the server and the browser would disagree");
  }

  // ── Wiring ────────────────────────────────────────────────────────────────
  const strip = (s) => s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
  for (const [file, arg] of [
    ["app/components/Practice.tsx", "question.question"],
    ["app/components/MockExam.tsx", "question.question"],
    ["app/today/DailyPracticeRunner.tsx", "q.question"],
  ]) {
    const src = strip(readFileSync(file, "utf8"));
    const call = src.match(/recordAnswer\(([^)]*)\)/)?.[1] ?? "";
    expect(call.includes(arg), `${file} does not pass the question to recordAnswer — its mistakes are never remembered`);
  }
  const actions = strip(readFileSync("app/lib/progress-actions.ts", "utf8"));
  expect(/isRealQuestion\(subject, topic, question\)/.test(actions),
    "recordAnswer stores the question text without checking it exists — any string could be written");
  expect(/allSettled/.test(actions), "the two writes are not independent — a missing review table could cost the recorded answer");
  expect(/deleteAllQuestionReviews\(user\.id\)/.test(actions.slice(actions.indexOf("deleteMyProgress"))),
    "'delete my progress' leaves the wrong-answer history behind");
  const sql = readFileSync("QUESTION_REVIEW_SETUP.sql", "utf8");
  expect(/enable row level security/i.test(sql), "question_reviews is created without RLS");
  expect(/revoke[\s\S]*from\s+anon/i.test(sql), "question_reviews is readable with the public key");
  expect(/notify pgrst/i.test(sql), "no schema reload — the table would 404 (PGRST205) until someone found out why");
} finally {
  rmSync(out, { recursive: true, force: true });
}

if (failures) {
  console.error(`\n${failures} of ${checks} question-review checks FAILED.`);
  process.exit(1);
}
console.log(`All ${checks} question-review checks passed.`);
