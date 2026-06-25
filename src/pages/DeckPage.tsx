import { ArrowLeft, BookOpenCheck, Gauge } from "lucide-react";
import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { CardListRow } from "../components/CardListRow";
import { GradeDistributionGraph } from "../components/GradeDistributionGraph";
import { StatChip } from "../components/StatChip";
import { calculateDeckStats, filterCardsByStat } from "../lib/studyLogic";
import { useStudyData } from "../providers/StudyDataProvider";
import type { DeckCardFilter } from "../types";

export const DeckPage = () => {
  const { deckId } = useParams();
  const { decks, getDeckCards, states, updateCard, updateCardState } = useStudyData();
  const [activeFilter, setActiveFilter] = useState<DeckCardFilter>("all");
  const deck = decks.find((item) => item.slug === deckId || item.id === deckId);
  const cards = useMemo(() => (deck ? getDeckCards(deck.id) : []), [deck, getDeckCards]);
  const stats = calculateDeckStats(cards, states);
  const visibleCards = useMemo(
    () => filterCardsByStat(cards, states, activeFilter),
    [activeFilter, cards, states]
  );

  if (!deck) {
    return (
      <section className="page">
        <Link className="back-link" to="/">
          <ArrowLeft aria-hidden="true" size={17} />
          Decks
        </Link>
        <div className="empty-state">Deck not found.</div>
      </section>
    );
  }

  const accuracy = stats.attempts > 0 ? Math.round((stats.correctCount / stats.attempts) * 100) : 0;
  const filterTitle =
    activeFilter === "all" ? "Cards" : `${activeFilter.charAt(0).toUpperCase()}${activeFilter.slice(1)} cards`;

  return (
    <section className="page deck-page">
      <Link className="back-link" to="/">
        <ArrowLeft aria-hidden="true" size={17} />
        Decks
      </Link>

      <div className="deck-header">
        <div>
          <span className="deck-source">{deck.sourceLabel}</span>
          <h1>{deck.title}</h1>
          <p>{deck.description}</p>
        </div>
        <GradeDistributionGraph stats={stats} />
      </div>

      <div className="action-strip">
        <Link className="primary-action" to={`/decks/${deck.slug}/quiz`}>
          <BookOpenCheck aria-hidden="true" size={19} />
          Quiz
        </Link>
        <Link className="secondary-action" to={`/decks/${deck.slug}/review`}>
          <Gauge aria-hidden="true" size={19} />
          Review weak cards
        </Link>
      </div>

      <div className="stats-grid">
        <StatChip label="Due" value={stats.dueCount} active={activeFilter === "due"} onClick={() => setActiveFilter("due")} />
        <StatChip
          label="Correct"
          value={stats.attempts ? `${stats.correctCards} / ${stats.totalCards}` : "New"}
          active={activeFilter === "correct"}
          onClick={() => setActiveFilter("correct")}
        />
        <StatChip
          label="Starred"
          value={stats.starredCards}
          active={activeFilter === "starred"}
          onClick={() => setActiveFilter("starred")}
        />
        <StatChip
          label="Hidden"
          value={stats.hiddenCards}
          active={activeFilter === "hidden"}
          onClick={() => setActiveFilter("hidden")}
        />
        <StatChip label="Accuracy" value={stats.attempts ? `${accuracy}%` : "New"} />
      </div>

      <div className="section-title">
        <h2>{filterTitle}</h2>
        <div className="section-actions">
          {activeFilter !== "all" ? (
            <button className="reset-filter-button" type="button" onClick={() => setActiveFilter("all")}>
              All
            </button>
          ) : null}
          <span>{visibleCards.length} shown</span>
        </div>
      </div>

      <div className="card-list">
        {visibleCards.map((card) => (
          <CardListRow
            key={card.id}
            card={card}
            states={states}
            onUpdateCard={(nextCard) => void updateCard(nextCard)}
            onUpdateState={(state) => void updateCardState(state)}
          />
        ))}
        {visibleCards.length === 0 ? <div className="empty-state compact">No cards match this filter.</div> : null}
      </div>
    </section>
  );
};
