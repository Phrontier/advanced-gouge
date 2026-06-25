import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { calculateDeckStats } from "../lib/studyLogic";
import { Card, Deck, UserCardState } from "../types";
import { PerformanceMark } from "./PerformanceMark";

type DeckCardProps = {
  deck: Deck;
  cards: Card[];
  states: Record<string, UserCardState>;
};

export const DeckCard = ({ deck, cards, states }: DeckCardProps) => {
  const stats = calculateDeckStats(cards, states);
  const accuracy = stats.attempts > 0 ? Math.round((stats.correctCount / stats.attempts) * 100) : 0;

  return (
    <Link className="deck-card" to={`/decks/${deck.slug}`}>
      <div className="deck-card-main">
        <div>
          <span className="deck-source">{deck.sourceLabel}</span>
          <h2>{deck.title}</h2>
        </div>
        <ChevronRight aria-hidden="true" size={22} />
      </div>
      <p>{deck.description}</p>
      <div className="deck-card-footer">
        <span>{stats.totalCards} cards</span>
        <span>{stats.attempts ? `${accuracy}% correct` : "Not started"}</span>
        <PerformanceMark mastery={stats.averageMastery} attempts={stats.attempts} />
      </div>
    </Link>
  );
};
