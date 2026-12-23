// Reading more than 1,000 rows from Supabase.
//
// ─────────────────────────────────────────────────────────────────────────────
// ⚠️ ASKING FOR 5,000 ROWS DOES NOT GET YOU 5,000 ROWS (bug check, 2026-12-23)
//
// Supabase's API has a "max rows" setting, 1,000 by default, and it is a
// CEILING, not a default page size. `limit=5000` comes back with 1,000 rows, a
// success status and no warning. progress.ts, flashcard-review.ts and
// question-review.ts all asked for 5,000 and believed they had got it.
//
// It was worse than it sounds, because the study timer writes a row every 30
// seconds. About eight hours of revising filled the whole allowance, and from
// then on each new row pushed an old one out: XP and levels went DOWN, topics
// stopped counting as covered, and the "revise for 10 hours" badge could never
// be earned at all, because 10 hours is 1,200 rows.
//
// So this asks page by page. Every caller must sort by something that cannot
// tie (created_at, then id), or a row could be on two pages or on neither.
// ─────────────────────────────────────────────────────────────────────────────

export const PAGE_ROWS = 1000;

/**
 * Up to `max` rows, in order. `fetchPage` returns null when a page could not
 * be read; what came before it is still used, because a slightly short history
 * is far better than telling someone they have done nothing.
 *
 * The first page is fetched alone, since nearly everybody fits in it. Only
 * when it comes back full are the rest fetched, all at once.
 */
export async function readPages<T>(
  fetchPage: (offset: number, limit: number) => Promise<T[] | null>,
  max: number,
): Promise<T[]> {
  const first = await fetchPage(0, Math.min(PAGE_ROWS, max));
  if (!first || first.length < PAGE_ROWS || max <= PAGE_ROWS) return first ?? [];

  const offsets: number[] = [];
  for (let at = PAGE_ROWS; at < max; at += PAGE_ROWS) offsets.push(at);
  const rest = await Promise.all(offsets.map((at) => fetchPage(at, Math.min(PAGE_ROWS, max - at))));

  const out = [...first];
  for (const page of rest) {
    if (!page) break;
    out.push(...page);
    if (page.length < PAGE_ROWS) break;
  }
  return out;
}
