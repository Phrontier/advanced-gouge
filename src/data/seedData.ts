import type { Card, Deck, UserCardState } from "../types";
import { allSystemsCards } from "./systemsCards.generated";

export const seedDecks: Deck[] = [
  {
    id: "systems-review",
    slug: "systems-review",
    title: "T-44C Systems - Primary",
    description: "High-quality T-44C Systems questions generated only from the primary source PDF.",
    sourceLabel: "T-44C systems.pdf",
    createdAt: "2026-06-25T00:00:00.000Z",
    updatedAt: "2026-06-25T00:00:00.000Z"
  },
  {
    id: "systems-cai-questions",
    slug: "systems-cai-questions",
    title: "Systems CAI Questions",
    description: "Supplemental Systems CAI question bank kept separate from the primary deck.",
    sourceLabel: "Sys CAI Questions.pdf",
    createdAt: "2026-06-25T00:00:00.000Z",
    updatedAt: "2026-06-25T00:00:00.000Z"
  },
  {
    id: "systems-practice-test",
    slug: "systems-practice-test",
    title: "Systems Practice Test",
    description: "Supplemental scanned practice-test questions with selected answers detected from the source.",
    sourceLabel: "Systems Practice Test (150 Questions) - Answers.pdf",
    createdAt: "2026-06-25T00:00:00.000Z",
    updatedAt: "2026-06-25T00:00:00.000Z"
  },
  {
    id: "systems-review-questions",
    slug: "systems-review-questions",
    title: "Systems Review Questions",
    description: "Supplemental Systems review-sheet questions kept separate from the primary deck.",
    sourceLabel: "Systems Review Questions.docx.pdf",
    createdAt: "2026-06-25T00:00:00.000Z",
    updatedAt: "2026-06-25T00:00:00.000Z"
  }
];

export const seedCards: Card[] = allSystemsCards;

export const defaultCardState = (cardId: string): UserCardState => ({
  cardId,
  mastery: 0,
  attempts: 0,
  correctCount: 0,
  missStreak: 0,
  lastSeenAt: null,
  nextDueAt: null,
  starred: false,
  hidden: false,
  fsrsStability: 0,
  fsrsDifficulty: 0,
  fsrsElapsedDays: 0,
  fsrsScheduledDays: 0,
  fsrsReps: 0,
  fsrsLapses: 0,
  fsrsLearningSteps: 0,
  fsrsState: "New",
  fsrsLastReviewAt: null
});
