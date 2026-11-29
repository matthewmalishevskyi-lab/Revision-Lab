-- ═══════════════════════════════════════════════════════════════════════════
--  PRIVACY_PURGE_FIX.sql — run once in Supabase (SQL Editor → New query → Run)
--
--  Found by the bug check on 2026-11-12. The nightly job in ACCOUNT_SETUP.sql
--  erased an account's `activity` and its `users` row and nothing else. These
--  were left behind for ever, which breaks what the privacy page promises:
--
--    flashcard_reviews   every card the person ever marked
--    clan_members        their membership (and a clan they LED was left with
--                        a leader who no longer exists, so nobody could ever
--                        change its banner or heir again)
--    password_resets     old reset tokens
--    quiz_players        their first name and account id in old live quizzes
--
--  This replaces the nightly job with one that calls a function doing all of
--  it, in an order that loses nothing: clans are handed on FIRST (to the
--  chosen heir if they are still a member, otherwise to whoever has been in
--  the clan longest), then everything that names the person is removed, then
--  the person.
--
--  Tested on Postgres 16, run twice: three erased accounts, one still in its
--  grace period kept, a clan handed to its heir, a clan whose heir was also
--  erased handed to its longest member, an empty clan removed.
--
--  Safe to run more than once: `create or replace` and a same-named
--  cron.schedule both replace what was there.
-- ═══════════════════════════════════════════════════════════════════════════

create or replace function public.purge_erased_accounts()
returns void
language plpgsql
as $$
declare
  gone uuid[];
begin
  select coalesce(array_agg(id), '{}')
    into gone
    from public.users
   where deleted_at is not null
     and deleted_at < now() - interval '30 days';

  if coalesce(array_length(gone, 1), 0) = 0 then
    return;
  end if;

  -- 1. A clan led by someone being erased goes to its heir, or failing that
  --    to its longest-standing remaining member.
  update public.clans c
     set created_by = coalesce(
           (select m.user_id from public.clan_members m
             where m.clan_id = c.id and m.user_id = c.heir_id and not (m.user_id = any(gone))),
           (select m.user_id from public.clan_members m
             where m.clan_id = c.id and not (m.user_id = any(gone))
             order by m.joined_at
             limit 1)),
         heir_id = null
   where c.created_by = any(gone)
     and exists (select 1 from public.clan_members m
                  where m.clan_id = c.id and not (m.user_id = any(gone)));

  -- 2. Their memberships, and any clan left with nobody in it at all.
  delete from public.clan_members where user_id = any(gone);
  delete from public.clans c
   where c.created_by = any(gone)
     and not exists (select 1 from public.clan_members m where m.clan_id = c.id);
  update public.clans set heir_id = null where heir_id = any(gone);

  -- 3. Everything else that names them.
  delete from public.flashcard_reviews where user_id = any(gone);
  delete from public.password_resets   where user_id = any(gone);
  update public.quiz_players
     set user_id = null, display_name = 'Player'
   where user_id = any(gone);
  delete from public.activity where user_id = any(gone);

  -- 4. The person. (question_reviews, exam_boards, game_saves and
  --    content_reports already go with them: their foreign keys cascade.)
  delete from public.users where id = any(gone);
end;
$$;

revoke execute on function public.purge_erased_accounts() from public;
revoke execute on function public.purge_erased_accounts() from anon, authenticated;

select cron.schedule(
  'revision-lab-nightly-cleanup',
  '17 3 * * *',
  $$
    select public.purge_erased_accounts();

    delete from public.login_throttle
    where last_failure_at < now() - interval '7 days'
      and (locked_until is null or locked_until < now());
  $$
);

-- To check it worked:
--   select jobname, schedule, active from cron.job;
--   select public.purge_erased_accounts();   -- safe to run by hand any time
