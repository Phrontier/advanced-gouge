import { DeckCard } from "../components/DeckCard";
import { useStudyData } from "../providers/StudyDataProvider";

export const HomePage = () => {
  const { decks, getDeckCards, loading, states, usingSeedData } = useStudyData();

  return (
    <section className="page home-page">
      <div className="page-heading">
        <div>
          <h1>Decks</h1>
          <p>Choose one deck, then study from inside that deck.</p>
        </div>
        {usingSeedData ? <span className="preview-pill">Seed preview</span> : null}
      </div>

      {loading ? (
        <div className="empty-state">Loading decks...</div>
      ) : (
        <div className="deck-grid">
          {decks.map((deck) => (
            <DeckCard key={deck.id} deck={deck} cards={getDeckCards(deck.id)} states={states} />
          ))}
        </div>
      )}
    </section>
  );
};
