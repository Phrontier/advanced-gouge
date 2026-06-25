import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { defaultCardState } from "../data/seedData";
import type { Card, Deck, UserCardState } from "../types";
import { DeckPage } from "./DeckPage";

const deck: Deck = {
  id: "systems-review",
  slug: "systems-review",
  title: "Systems Review",
  description: "Fixture deck",
  sourceLabel: "Fixture",
  createdAt: "2026-06-25T00:00:00.000Z",
  updatedAt: "2026-06-25T00:00:00.000Z"
};

const cards: Card[] = [
  {
    id: "card-due",
    deckId: deck.id,
    question: "Due question?",
    answer: "Due answer",
    type: "multiple_choice",
    choices: ["Due answer", "Other"],
    orderIndex: 1
  },
  {
    id: "card-starred",
    deckId: deck.id,
    question: "Starred question?",
    answer: "Starred answer",
    type: "true_false",
    choices: ["True", "False"],
    orderIndex: 2
  },
  {
    id: "card-hidden",
    deckId: deck.id,
    question: "Hidden question?",
    answer: "Hidden answer",
    type: "multiple_choice",
    choices: ["Hidden answer", "Other"],
    orderIndex: 3
  }
];

const states: Record<string, UserCardState> = {
  "card-due": {
    ...defaultCardState("card-due"),
    mastery: 75,
    attempts: 2,
    correctCount: 1,
    nextDueAt: "2026-06-25T00:00:00.000Z"
  },
  "card-starred": { ...defaultCardState("card-starred"), starred: true },
  "card-hidden": { ...defaultCardState("card-hidden"), hidden: true, starred: true }
};

const updateCardState = vi.fn();

vi.mock("../providers/StudyDataProvider", () => ({
  useStudyData: () => ({
    decks: [deck],
    getDeckCards: () => cards,
    states,
    updateCardState
  })
}));

const renderDeckPage = () =>
  render(
    <MemoryRouter initialEntries={["/decks/systems-review"]}>
      <Routes>
        <Route path="/decks/:deckId" element={<DeckPage />} />
      </Routes>
    </MemoryRouter>
  );

describe("DeckPage", () => {
  beforeEach(() => {
    updateCardState.mockClear();
  });

  it("filters cards from clickable stat chips and resets to all", async () => {
    const user = userEvent.setup();
    renderDeckPage();

    expect(screen.queryByText("Active")).not.toBeInTheDocument();
    expect(screen.getByText("Due question?")).toBeInTheDocument();
    expect(screen.getByText("Starred question?")).toBeInTheDocument();
    expect(screen.getByText("Hidden question?")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /Hidden/i }));
    expect(screen.getByText("Hidden question?")).toBeInTheDocument();
    expect(screen.queryByText("Due question?")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "All" }));
    expect(screen.getByText("Due question?")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /Starred/i }));
    expect(screen.getByText("Starred question?")).toBeInTheDocument();
    expect(screen.getByText("Hidden question?")).toBeInTheDocument();
    expect(screen.queryByText("Due question?")).not.toBeInTheDocument();
  });
});
