import { describe, expect, it } from "vitest";
import { defaultCardState } from "../data/seedData";
import type { Card, UserCardState } from "../types";
import {
  calculateDeckStats,
  continueThroughDeck,
  filterCardsByStat,
  getGradeDistribution,
  gradeAnswer,
  scheduleAnswerWithFsrs,
  selectStudyCards
} from "./studyLogic";

const cards: Card[] = [
  {
    id: "fixture-1",
    deckId: "systems-review",
    question: "Fixture question 1?",
    answer: "A",
    type: "multiple_choice",
    choices: ["A", "B", "C", "D"],
    orderIndex: 1
  },
  {
    id: "fixture-2",
    deckId: "systems-review",
    question: "Fixture question 2?",
    answer: "True",
    type: "true_false",
    choices: ["True", "False"],
    orderIndex: 2
  },
  {
    id: "fixture-3",
    deckId: "systems-review",
    question: "Fixture question 3?",
    answer: "C",
    type: "multiple_choice",
    choices: ["A", "B", "C", "D"],
    orderIndex: 3
  }
];

describe("studyLogic", () => {
  it("grades answers and updates mastery", () => {
    const card = cards[0];
    const initial = defaultCardState(card.id);

    const correct = gradeAnswer(card, initial, card.answer, new Date("2026-06-25T12:00:00.000Z"));
    expect(correct.isCorrect).toBe(true);
    expect(correct.nextState.mastery).toBeGreaterThan(initial.mastery);
    expect(correct.nextState.correctCount).toBe(1);
    expect(correct.nextState.missStreak).toBe(0);
    expect(correct.nextState.fsrsReps).toBe(1);
    expect(correct.nextState.fsrsState).not.toBe("New");

    const incorrect = gradeAnswer(card, correct.nextState, "Wrong", new Date("2026-06-25T13:00:00.000Z"));
    expect(incorrect.isCorrect).toBe(false);
    expect(incorrect.nextState.mastery).toBeLessThan(correct.nextState.mastery);
    expect(incorrect.nextState.missStreak).toBe(1);
    expect(incorrect.nextState.fsrsLapses).toBeGreaterThanOrEqual(correct.nextState.fsrsLapses);
  });

  it("maps automatic answer correctness into FSRS scheduling", () => {
    const initial = defaultCardState(cards[0].id);
    const correct = scheduleAnswerWithFsrs(initial, true, new Date("2026-06-25T12:00:00.000Z"));
    const incorrect = scheduleAnswerWithFsrs(initial, false, new Date("2026-06-25T12:00:00.000Z"));

    expect(correct.fsrsCard.reps).toBe(1);
    expect(incorrect.fsrsCard.reps).toBe(1);
    expect(correct.fsrsCard.due.getTime()).toBeGreaterThanOrEqual(incorrect.fsrsCard.due.getTime());
  });

  it("prioritizes weak cards and excludes hidden cards for review", () => {
    const states: Record<string, UserCardState> = {
      [cards[0].id]: { ...defaultCardState(cards[0].id), mastery: 90, attempts: 6 },
      [cards[1].id]: { ...defaultCardState(cards[1].id), mastery: 15, attempts: 5, missStreak: 2 },
      [cards[2].id]: { ...defaultCardState(cards[2].id), mastery: 0, hidden: true }
    };

    const selected = selectStudyCards(cards, states, "review", 10, new Date("2026-06-25T12:00:00.000Z"));
    expect(selected.map((card) => card.id)).toEqual([cards[1].id, cards[0].id]);
  });

  it("limits quiz batches to 10 cards", () => {
    const manyCards = Array.from({ length: 12 }, (_value, index) => ({
      ...cards[0],
      id: `card-${index}`,
      orderIndex: index
    }));

    expect(selectStudyCards(manyCards, {}, "quiz", 10)).toHaveLength(10);
  });

  it("continues through unseen deck cards only", () => {
    const seen = new Set([cards[0].id]);
    const selected = continueThroughDeck(cards, {}, seen, 10);
    expect(selected.map((card) => card.id)).toEqual([cards[1].id, cards[2].id]);
  });

  it("calculates deck stats from per-card state", () => {
    const states: Record<string, UserCardState> = {
      [cards[0].id]: { ...defaultCardState(cards[0].id), mastery: 80, attempts: 2, correctCount: 2 },
      [cards[1].id]: { ...defaultCardState(cards[1].id), mastery: 40, attempts: 2, correctCount: 1, starred: true },
      [cards[2].id]: { ...defaultCardState(cards[2].id), hidden: true }
    };

    const stats = calculateDeckStats(cards, states);
    expect(stats.totalCards).toBe(3);
    expect(stats.activeCards).toBe(2);
    expect(stats.hiddenCards).toBe(1);
    expect(stats.starredCards).toBe(1);
    expect(stats.correctCards).toBe(2);
    expect(stats.averageMastery).toBe(60);
    expect(stats.correctCount).toBe(3);
    expect(stats.grade).toBe("D");
  });

  it("filters cards by due, correct, starred, and hidden stats", () => {
    const now = new Date("2026-06-25T12:00:00.000Z");
    const states: Record<string, UserCardState> = {
      [cards[0].id]: {
        ...defaultCardState(cards[0].id),
        mastery: 80,
        attempts: 2,
        correctCount: 2,
        nextDueAt: "2026-06-25T11:00:00.000Z"
      },
      [cards[1].id]: { ...defaultCardState(cards[1].id), starred: true },
      [cards[2].id]: { ...defaultCardState(cards[2].id), hidden: true, starred: true }
    };

    expect(filterCardsByStat(cards, states, "due", now).map((card) => card.id)).toEqual([cards[0].id, cards[1].id]);
    expect(filterCardsByStat(cards, states, "correct", now).map((card) => card.id)).toEqual([cards[0].id]);
    expect(filterCardsByStat(cards, states, "starred", now).map((card) => card.id)).toEqual([cards[1].id, cards[2].id]);
    expect(filterCardsByStat(cards, states, "hidden", now).map((card) => card.id)).toEqual([cards[2].id]);
  });

  it("builds grade distribution buckets", () => {
    const states: Record<string, UserCardState> = {
      [cards[0].id]: { ...defaultCardState(cards[0].id), mastery: 85, attempts: 3, fsrsState: "Review", fsrsStability: 12 },
      [cards[1].id]: { ...defaultCardState(cards[1].id), mastery: 35, attempts: 2, fsrsState: "Learning", fsrsStability: 1 },
      [cards[2].id]: defaultCardState(cards[2].id)
    };

    const distribution = getGradeDistribution(cards, states, new Date("2026-06-25T12:00:00.000Z"));
    expect(distribution.New).toBe(1);
    expect(distribution.Hard + distribution.Good + distribution.Easy).toBeGreaterThan(0);
  });
});
