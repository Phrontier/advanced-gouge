export type QuestionType = "multiple_choice" | "true_false";

export type Deck = {
  id: string;
  slug: string;
  title: string;
  description: string;
  sourceLabel: string;
  createdAt: string;
  updatedAt: string;
};

export type Card = {
  id: string;
  deckId: string;
  question: string;
  answer: string;
  type: QuestionType;
  choices: string[];
  explanation?: string;
  orderIndex: number;
};

export type EditableCardFields = Pick<Card, "question" | "answer" | "type" | "choices" | "explanation">;

export type UserCardState = {
  cardId: string;
  mastery: number;
  attempts: number;
  correctCount: number;
  missStreak: number;
  lastSeenAt: string | null;
  nextDueAt: string | null;
  starred: boolean;
  hidden: boolean;
  fsrsStability: number;
  fsrsDifficulty: number;
  fsrsElapsedDays: number;
  fsrsScheduledDays: number;
  fsrsReps: number;
  fsrsLapses: number;
  fsrsLearningSteps: number;
  fsrsState: "New" | "Learning" | "Review" | "Relearning";
  fsrsLastReviewAt: string | null;
};

export type StudyMode = "quiz" | "review";

export type AnswerGrade = {
  isCorrect: boolean;
  selectedAnswer: string;
  correctAnswer: string;
  nextState: UserCardState;
};

export type DeckStats = {
  totalCards: number;
  activeCards: number;
  hiddenCards: number;
  starredCards: number;
  averageMastery: number;
  attempts: number;
  correctCount: number;
  dueCount: number;
  correctCards: number;
  grade: "A" | "B" | "C" | "D" | "F";
  gradeDistribution: Record<PerformanceGrade, number>;
};

export type PerformanceGrade = "New" | "Again" | "Hard" | "Good" | "Easy";

export type DeckCardFilter = "all" | "due" | "correct" | "starred" | "hidden";

export type SessionAnswer = {
  cardId: string;
  selectedAnswer: string;
  correctAnswer: string;
  isCorrect: boolean;
};
