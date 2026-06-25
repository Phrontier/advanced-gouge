alter table public.user_card_state
  add column if not exists fsrs_stability double precision not null default 0,
  add column if not exists fsrs_difficulty double precision not null default 0,
  add column if not exists fsrs_elapsed_days integer not null default 0,
  add column if not exists fsrs_scheduled_days integer not null default 0,
  add column if not exists fsrs_reps integer not null default 0,
  add column if not exists fsrs_lapses integer not null default 0,
  add column if not exists fsrs_learning_steps integer not null default 0,
  add column if not exists fsrs_state text not null default 'New',
  add column if not exists fsrs_last_review_at timestamptz;

alter table public.user_card_state
  add constraint user_card_state_fsrs_state_check
  check (fsrs_state in ('New', 'Learning', 'Review', 'Relearning')) not valid;

alter table public.user_card_state
  validate constraint user_card_state_fsrs_state_check;

update public.user_card_state
set
  fsrs_reps = greatest(fsrs_reps, attempts),
  fsrs_lapses = greatest(fsrs_lapses, miss_streak),
  fsrs_last_review_at = coalesce(fsrs_last_review_at, last_seen_at),
  fsrs_scheduled_days = case
    when fsrs_scheduled_days > 0 then fsrs_scheduled_days
    when next_due_at is not null and last_seen_at is not null then greatest(0, ceil(extract(epoch from (next_due_at - last_seen_at)) / 86400.0)::integer)
    else 0
  end,
  fsrs_state = case
    when attempts = 0 then 'New'
    when mastery >= 55 then 'Review'
    when miss_streak > 0 then 'Relearning'
    else 'Learning'
  end
where true;

create index if not exists user_card_state_fsrs_due_idx
on public.user_card_state(user_id, hidden, next_due_at, fsrs_state, fsrs_stability);
