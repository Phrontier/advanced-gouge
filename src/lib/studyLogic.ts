import { createEmptyCard, fsrs, Rating, State, type Card as FsrsCard, type Grade } from "ts-fsrs";
import type {
  AnswerGrade,
  Card,
  DeckCardFilter,
  DeckStats,
  PerformanceGrade,
  StudyMode,
  UserCardState
} from "../types";
import { defaultCardState } from "../data/seedData";

const DAY = 24 * 60 * 60 * 1000;
const scheduler = fsrs({
  request_retention: 0.9,
  maximum_interval: 3650,
  enable_fuzz: false,
  enable_short_term: true,
  learning_steps: ["10m"],
  relearning_steps: ["10m"]
});

const stateToFsrsState = (state: UserCardState): State => {
  switch (state.fsrsState) {
    case "Learning":
      return State.Learning;
    case "Review":
      return State.Review;
    case "Relearning":
      return State.Relearning;
    case "New":
    default:
      return State.New;
  }
};

const fsrsStateToState = (state: State): UserCardState["fsrsState"] => {
  switch (state) {
    case State.Learning:
      return "Learning";
    case State.Review:
      return "Review";
    case State.Relearning:
      return "Relearning";
    case State.New:
    default:
      return "New";
  }
};

const stateToFsrsCard = (state: UserCardState, now: Date): FsrsCard => {
  const emptyCard = createEmptyCard(now);
  const lastReview = state.fsrsLastReviewAt ?? state.lastSeenAt;
  return {
    ...emptyCard,
    due: state.nextDueAt ? new Date(state.nextDueAt) : now,
    stability: state.fsrsStability,
    difficulty: state.fsrsDifficulty,
    elapsed_days: state.fsrsElapsedDays,
    scheduled_days: state.fsrsScheduledDays,
    reps: state.fsrsReps,
    lapses: state.fsrsLapses,
    learning_steps: state.fsrsLearningSteps,
    state: stateToFsrsState(state),
    last_review: lastReview ? new Date(lastReview) : state.attempts > 0 ? now : undefined
  };
};

export const clampMastery = (value: number) => Math.max(0, Math.min(100, Math.round(value)));

export const getCardState = (
  states: Record<string, UserCardState>,
  cardId: string
): UserCardState => states[cardId] ?? defaultCardState(cardId);

export const performanceTone = (mastery: number, attempts = 0) => {
  if (attempts === 0) return "new";
  if (mastery >= 80) return "strong";
  if (mastery >= 55) return "steady";
  if (mastery >= 30) return "shaky";
  return "weak";
};

export const masteryLabel = (mastery: number, attempts = 0) => {
  if (attempts === 0) return "New";
  if (mastery >= 80) return "Strong";
  if (mastery >= 55) return "Steady";
  if (mastery >= 30) return "Needs work";
  return "Weak";
};

export const retrievabilityForState = (state: UserCardState, now = new Date()) => {
  if (state.attempts === 0 || state.fsrsState === "New" || state.fsrsStability <= 0) return 0;
  try {
    return scheduler.get_retrievability(stateToFsrsCard(state, now), now, false) ?? 0;
  } catch {
    return state.mastery / 100;
  }
};

export const gradeFromState = (state: UserCardState, now = new Date()): PerformanceGrade => {
  if (state.attempts === 0 || state.fsrsState === "New") return "New";
  if (state.missStreak > 0 || state.fsrsState === "Relearning") return "Again";
  const retrievability = retrievabilityForState(state, now);
  if (retrievability >= 0.92 && state.mastery >= 80) return "Easy";
  if (retrievability >= 0.75 || state.mastery >= 55) return "Good";
  return "Hard";
};

export const letterGradeFromMastery = (mastery: number): DeckStats["grade"] => {
  if (mastery >= 90) return "A";
  if (mastery >= 80) return "B";
  if (mastery >= 70) return "C";
  if (mastery >= 60) return "D";
  return "F";
};

export const getGradeDistribution = (
  cards: Card[],
  states: Record<string, UserCardState>,
  now = new Date()
): Record<PerformanceGrade, number> => {
  const distribution: Record<PerformanceGrade, number> = {
    New: 0,
    Again: 0,
    Hard: 0,
    Good: 0,
    Easy: 0
  };

  for (const card of cards) {
    distribution[gradeFromState(getCardState(states, card.id), now)] += 1;
  }

  return distribution;
};

const ratingForAnswer = (isCorrect: boolean, currentState: UserCardState): Grade => {
  if (!isCorrect) return Rating.Again as Grade;
  const currentGrade = gradeFromState(currentState);
  return (currentGrade === "Good" || currentGrade === "Easy" ? Rating.Easy : Rating.Good) as Grade;
};

export const scheduleAnswerWithFsrs = (
  currentState: UserCardState,
  isCorrect: boolean,
  now = new Date()
) => {
  const rating = ratingForAnswer(isCorrect, currentState);
  const result = scheduler.next(stateToFsrsCard(currentState, now), now, rating);
  return { rating, fsrsCard: result.card, log: result.log };
};

export const gradeAnswer = (
  card: Card,
  currentState: UserCardState,
  selectedAnswer: string,
  now = new Date()
): AnswerGrade => {
  const normalizedSelected = selectedAnswer.trim().toLowerCase();
  const normalizedCorrect = card.answer.trim().toLowerCase();
  const isCorrect = normalizedSelected === normalizedCorrect;
  const scheduled = scheduleAnswerWithFsrs(currentState, isCorrect, now);
  const attempts = currentState.attempts + 1;
  const correctCount = currentState.correctCount + (isCorrect ? 1 : 0);
  const missStreak = isCorrect ? 0 : currentState.missStreak + 1;
  const masteryDelta = scheduled.rating === Rating.Easy ? 20 : scheduled.rating === Rating.Good ? 14 : -24 - currentState.missStreak * 4;
  const mastery = clampMastery(currentState.mastery + masteryDelta);

  return {
    isCorrect,
    selectedAnswer,
    correctAnswer: card.answer,
    nextState: {
      ...currentState,
      mastery,
      attempts,
      correctCount,
      missStreak,
      lastSeenAt: now.toISOString(),
      nextDueAt: scheduled.fsrsCard.due.toISOString(),
      fsrsStability: scheduled.fsrsCard.stability,
      fsrsDifficulty: scheduled.fsrsCard.difficulty,
      fsrsElapsedDays: scheduled.fsrsCard.elapsed_days,
      fsrsScheduledDays: scheduled.fsrsCard.scheduled_days,
      fsrsReps: scheduled.fsrsCard.reps,
      fsrsLapses: scheduled.fsrsCard.lapses,
      fsrsLearningSteps: scheduled.fsrsCard.learning_steps,
      fsrsState: fsrsStateToState(scheduled.fsrsCard.state),
      fsrsLastReviewAt: scheduled.fsrsCard.last_review?.toISOString() ?? now.toISOString()
    }
  };
};

const reviewScore = (card: Card, state: UserCardState, now: Date) => {
  if (state.hidden) return Number.POSITIVE_INFINITY;
  const dueAt = state.nextDueAt ? new Date(state.nextDueAt).getTime() : 0;
  const isDue = dueAt <= now.getTime();
  const daysUntilDue = state.nextDueAt ? Math.floor((new Date(state.nextDueAt).getTime() - now.getTime()) / DAY) : -1;
  const retrievability = retrievabilityForState(state, now);
  const ageBonus = state.lastSeenAt
    ? Math.min(30, Math.floor((now.getTime() - new Date(state.lastSeenAt).getTime()) / DAY))
    : 35;
  const dueBonus = isDue ? -60 : Math.max(-20, daysUntilDue * 2);
  const newCardBonus = state.attempts === 0 ? -22 : 0;
  const missPenalty = state.missStreak * -16;
  const stabilityBonus = Math.min(20, state.fsrsStability);
  return state.mastery + retrievability * 60 + stabilityBonus + dueBonus + newCardBonus + missPenalty - ageBonus + card.orderIndex * 0.01;
};

export const selectStudyCards = (
  cards: Card[],
  states: Record<string, UserCardState>,
  mode: StudyMode,
  limit = 10,
  now = new Date()
) => {
  const activeCards = cards.filter((card) => !getCardState(states, card.id).hidden);
  const ordered =
    mode === "review" || mode === "quiz"
      ? [...activeCards].sort((a, b) => reviewScore(a, getCardState(states, a.id), now) - reviewScore(b, getCardState(states, b.id), now))
      : activeCards;

  return ordered.slice(0, limit);
};

export const continueWithPerformance = (
  cards: Card[],
  states: Record<string, UserCardState>,
  limit = 10
) => selectStudyCards(cards, states, "review", limit);

export const continueThroughDeck = (
  cards: Card[],
  states: Record<string, UserCardState>,
  seenCardIds: Set<string>,
  limit = 10
) =>
  cards
    .filter((card) => !seenCardIds.has(card.id))
    .filter((card) => !getCardState(states, card.id).hidden)
    .sort((a, b) => a.orderIndex - b.orderIndex)
    .slice(0, limit);

export const calculateDeckStats = (
  cards: Card[],
  states: Record<string, UserCardState>,
  now = new Date()
): DeckStats => {
  const cardStates = cards.map((card) => getCardState(states, card.id));
  const activeStates = cardStates.filter((state) => !state.hidden);
  const gradeDistribution = getGradeDistribution(cards, states, now);
  const averageMastery =
    activeStates.length === 0
      ? 0
      : Math.round(activeStates.reduce((sum, state) => sum + state.mastery, 0) / activeStates.length);

  return {
    totalCards: cards.length,
    activeCards: activeStates.length,
    hiddenCards: cardStates.length - activeStates.length,
    starredCards: cardStates.filter((state) => state.starred).length,
    averageMastery,
    attempts: cardStates.reduce((sum, state) => sum + state.attempts, 0),
    correctCount: cardStates.reduce((sum, state) => sum + state.correctCount, 0),
    dueCount: activeStates.filter((state) => !state.nextDueAt || new Date(state.nextDueAt).getTime() <= now.getTime()).length,
    correctCards: activeStates.filter((state) => state.correctCount > 0 && state.mastery > 0).length,
    grade: letterGradeFromMastery(averageMastery),
    gradeDistribution
  };
};

export const filterCardsByStat = (
  cards: Card[],
  states: Record<string, UserCardState>,
  filter: DeckCardFilter,
  now = new Date()
) => {
  if (filter === "all") return cards;

  return cards.filter((card) => {
    const state = getCardState(states, card.id);
    if (filter === "due") return !state.hidden && (!state.nextDueAt || new Date(state.nextDueAt).getTime() <= now.getTime());
    if (filter === "correct") return !state.hidden && state.correctCount > 0 && state.mastery > 0;
    if (filter === "starred") return state.starred;
    if (filter === "hidden") return state.hidden;
    return true;
  });
};
