import { createClient } from "@supabase/supabase-js";
import type { Card, Deck, UserCardState } from "../types";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabasePublishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabasePublishableKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl!, supabasePublishableKey!, {
      auth: {
        persistSession: true,
        autoRefreshToken: true
      }
    })
  : null;

type DeckRow = {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  source_label: string | null;
  created_at: string;
  updated_at: string;
};

type CardRow = {
  id: string;
  deck_id: string;
  question: string;
  answer: string;
  type: "multiple_choice" | "true_false";
  choices: string[];
  explanation: string | null;
  order_index: number;
};

type StateRow = {
  card_id: string;
  mastery: number;
  attempts: number;
  correct_count: number;
  miss_streak: number;
  last_seen_at: string | null;
  next_due_at: string | null;
  starred: boolean;
  hidden: boolean;
  fsrs_stability?: number | null;
  fsrs_difficulty?: number | null;
  fsrs_elapsed_days?: number | null;
  fsrs_scheduled_days?: number | null;
  fsrs_reps?: number | null;
  fsrs_lapses?: number | null;
  fsrs_learning_steps?: number | null;
  fsrs_state?: "New" | "Learning" | "Review" | "Relearning" | null;
  fsrs_last_review_at?: string | null;
};

export const mapDeck = (row: DeckRow): Deck => ({
  id: row.id,
  slug: row.slug,
  title: row.title,
  description: row.description ?? "",
  sourceLabel: row.source_label ?? "Deck",
  createdAt: row.created_at,
  updatedAt: row.updated_at
});

export const mapCard = (row: CardRow): Card => ({
  id: row.id,
  deckId: row.deck_id,
  question: row.question,
  answer: row.answer,
  type: row.type,
  choices: row.choices,
  explanation: row.explanation ?? undefined,
  orderIndex: row.order_index
});

export const mapState = (row: StateRow): UserCardState => ({
  cardId: row.card_id,
  mastery: row.mastery,
  attempts: row.attempts,
  correctCount: row.correct_count,
  missStreak: row.miss_streak,
  lastSeenAt: row.last_seen_at,
  nextDueAt: row.next_due_at,
  starred: row.starred,
  hidden: row.hidden,
  fsrsStability: row.fsrs_stability ?? 0,
  fsrsDifficulty: row.fsrs_difficulty ?? 0,
  fsrsElapsedDays: row.fsrs_elapsed_days ?? 0,
  fsrsScheduledDays: row.fsrs_scheduled_days ?? 0,
  fsrsReps: row.fsrs_reps ?? row.attempts,
  fsrsLapses: row.fsrs_lapses ?? row.miss_streak,
  fsrsLearningSteps: row.fsrs_learning_steps ?? 0,
  fsrsState: row.fsrs_state ?? "New",
  fsrsLastReviewAt: row.fsrs_last_review_at ?? row.last_seen_at
});

export const stateToRow = (state: UserCardState, userId: string) => ({
  user_id: userId,
  card_id: state.cardId,
  mastery: state.mastery,
  attempts: state.attempts,
  correct_count: state.correctCount,
  miss_streak: state.missStreak,
  last_seen_at: state.lastSeenAt,
  next_due_at: state.nextDueAt,
  starred: state.starred,
  hidden: state.hidden,
  fsrs_stability: state.fsrsStability,
  fsrs_difficulty: state.fsrsDifficulty,
  fsrs_elapsed_days: state.fsrsElapsedDays,
  fsrs_scheduled_days: state.fsrsScheduledDays,
  fsrs_reps: state.fsrsReps,
  fsrs_lapses: state.fsrsLapses,
  fsrs_learning_steps: state.fsrsLearningSteps,
  fsrs_state: state.fsrsState,
  fsrs_last_review_at: state.fsrsLastReviewAt
});
