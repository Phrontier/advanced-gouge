create extension if not exists pgcrypto;

create table public.decks (
  id text primary key,
  slug text not null unique,
  title text not null,
  description text not null default '',
  source_label text not null default 'Deck',
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.cards (
  id text primary key,
  deck_id text not null references public.decks(id) on delete cascade,
  question text not null,
  answer text not null,
  type text not null check (type in ('multiple_choice', 'true_false')),
  choices jsonb not null check (jsonb_typeof(choices) = 'array'),
  explanation text,
  order_index integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.user_card_state (
  user_id uuid not null references auth.users(id) on delete cascade,
  card_id text not null references public.cards(id) on delete cascade,
  mastery integer not null default 0 check (mastery between 0 and 100),
  attempts integer not null default 0 check (attempts >= 0),
  correct_count integer not null default 0 check (correct_count >= 0),
  miss_streak integer not null default 0 check (miss_streak >= 0),
  last_seen_at timestamptz,
  next_due_at timestamptz,
  starred boolean not null default false,
  hidden boolean not null default false,
  updated_at timestamptz not null default now(),
  primary key (user_id, card_id)
);

create table public.study_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  deck_id text not null references public.decks(id) on delete cascade,
  mode text not null check (mode in ('quiz', 'review')),
  started_at timestamptz not null default now(),
  completed_at timestamptz,
  total_cards integer not null default 0 check (total_cards >= 0),
  correct_count integer not null default 0 check (correct_count >= 0)
);

create table public.study_session_answers (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.study_sessions(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  card_id text not null references public.cards(id) on delete cascade,
  selected_answer text not null,
  correct_answer text not null,
  is_correct boolean not null,
  answered_at timestamptz not null default now()
);

create index cards_deck_order_idx on public.cards(deck_id, order_index);
create index user_card_state_due_idx on public.user_card_state(user_id, hidden, next_due_at, mastery);
create index study_sessions_user_deck_idx on public.study_sessions(user_id, deck_id, started_at desc);
create index study_session_answers_session_idx on public.study_session_answers(session_id);

alter table public.decks enable row level security;
alter table public.cards enable row level security;
alter table public.user_card_state enable row level security;
alter table public.study_sessions enable row level security;
alter table public.study_session_answers enable row level security;

grant select on public.decks to anon, authenticated;
grant select on public.cards to anon, authenticated;
grant select, insert, update, delete on public.user_card_state to authenticated;
grant select, insert, update, delete on public.study_sessions to authenticated;
grant select, insert, update, delete on public.study_session_answers to authenticated;

create policy "Published decks are readable"
on public.decks for select
to anon, authenticated
using (published = true);

create policy "Published deck cards are readable"
on public.cards for select
to anon, authenticated
using (
  exists (
    select 1
    from public.decks
    where decks.id = cards.deck_id
      and decks.published = true
  )
);

create policy "Users can read their own card state"
on public.user_card_state for select
to authenticated
using ((select auth.uid()) = user_id);

create policy "Users can insert their own card state"
on public.user_card_state for insert
to authenticated
with check ((select auth.uid()) = user_id);

create policy "Users can update their own card state"
on public.user_card_state for update
to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

create policy "Users can delete their own card state"
on public.user_card_state for delete
to authenticated
using ((select auth.uid()) = user_id);

create policy "Users can read their own sessions"
on public.study_sessions for select
to authenticated
using ((select auth.uid()) = user_id);

create policy "Users can insert their own sessions"
on public.study_sessions for insert
to authenticated
with check ((select auth.uid()) = user_id);

create policy "Users can update their own sessions"
on public.study_sessions for update
to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

create policy "Users can delete their own sessions"
on public.study_sessions for delete
to authenticated
using ((select auth.uid()) = user_id);

create policy "Users can read their own session answers"
on public.study_session_answers for select
to authenticated
using ((select auth.uid()) = user_id);

create policy "Users can insert their own session answers"
on public.study_session_answers for insert
to authenticated
with check ((select auth.uid()) = user_id);

create policy "Users can update their own session answers"
on public.study_session_answers for update
to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

create policy "Users can delete their own session answers"
on public.study_session_answers for delete
to authenticated
using ((select auth.uid()) = user_id);
