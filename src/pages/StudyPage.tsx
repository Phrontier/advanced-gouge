import { ArrowLeft, CheckCircle2, EyeOff, Star, XCircle } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { defaultCardState } from "../data/seedData";
import {
  continueThroughDeck,
  continueWithPerformance,
  getCardState,
  gradeAnswer,
  selectStudyCards
} from "../lib/studyLogic";
import { useStudyData } from "../providers/StudyDataProvider";
import type { AnswerGrade, Card, SessionAnswer, StudyMode } from "../types";

type StudyPageProps = {
  mode: StudyMode;
};

export const StudyPage = ({ mode }: StudyPageProps) => {
  const { deckId } = useParams();
  const { decks, getDeckCards, recordStudySession, states, updateCardState } = useStudyData();
  const deck = decks.find((item) => item.slug === deckId || item.id === deckId);
  const cards = useMemo(() => (deck ? getDeckCards(deck.id) : []), [deck, getDeckCards]);
  const [sessionCards, setSessionCards] = useState<Card[]>([]);
  const [seenCardIds, setSeenCardIds] = useState<Set<string>>(() => new Set());
  const [currentIndex, setCurrentIndex] = useState(0);
  const [grade, setGrade] = useState<AnswerGrade | null>(null);
  const [answers, setAnswers] = useState<SessionAnswer[]>([]);

  useEffect(() => {
    setSessionCards(selectStudyCards(cards, states, mode, 10));
    setSeenCardIds(new Set());
    setCurrentIndex(0);
    setGrade(null);
    setAnswers([]);
  }, [cards, deck?.id, mode]);

  const currentCard = sessionCards[currentIndex];
  const isComplete = sessionCards.length > 0 && currentIndex >= sessionCards.length;
  const correctCount = answers.filter((answer) => answer.isCorrect).length;

  const chooseAnswer = async (answer: string) => {
    if (!currentCard || grade) return;
    const currentState = getCardState(states, currentCard.id);
    const nextGrade = gradeAnswer(currentCard, currentState, answer);
    setGrade(nextGrade);
    setAnswers((current) => [
      ...current,
      {
        cardId: currentCard.id,
        selectedAnswer: answer,
        correctAnswer: currentCard.answer,
        isCorrect: nextGrade.isCorrect
      }
    ]);
    setSeenCardIds((current) => new Set([...current, currentCard.id]));
    await updateCardState(nextGrade.nextState);
  };

  const goNext = async () => {
    if (!deck) return;
    if (currentIndex + 1 >= sessionCards.length) {
      await recordStudySession(deck.id, mode, answers);
    }
    setGrade(null);
    setCurrentIndex((index) => index + 1);
  };

  const startSession = (nextCards: Card[]) => {
    setSessionCards(nextCards);
    setCurrentIndex(0);
    setGrade(null);
    setAnswers([]);
  };

  const toggleStar = async () => {
    if (!currentCard) return;
    const state = getCardState(states, currentCard.id);
    await updateCardState({ ...state, starred: !state.starred });
  };

  const toggleHidden = async () => {
    if (!currentCard) return;
    const state = states[currentCard.id] ?? defaultCardState(currentCard.id);
    await updateCardState({ ...state, hidden: !state.hidden });
  };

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

  if (sessionCards.length === 0) {
    return (
      <section className="page study-page">
        <Link className="back-link" to={`/decks/${deck.slug}`}>
          <ArrowLeft aria-hidden="true" size={17} />
          {deck.title}
        </Link>
        <div className="empty-state">
          <h1>No cards available</h1>
          <p>Unhide cards on the deck page to study this deck.</p>
        </div>
      </section>
    );
  }

  if (isComplete) {
    const nextPerformanceCards = continueWithPerformance(cards, states, 10);
    const nextDeckCards = continueThroughDeck(cards, states, seenCardIds, 10);

    return (
      <section className="page study-page">
        <Link className="back-link" to={`/decks/${deck.slug}`}>
          <ArrowLeft aria-hidden="true" size={17} />
          {deck.title}
        </Link>

        <div className="session-complete">
          <span className="session-kicker">{mode === "review" ? "Weak-card review" : "Quiz"}</span>
          <h1>{correctCount} correct</h1>
          <p>
            You answered {answers.length} cards. Performance is already folded into this deck's weak-card queue.
          </p>
          <div className="complete-actions">
            <button className="primary-action" onClick={() => startSession(nextPerformanceCards)}>
              Continue with performance
            </button>
            <button
              className="secondary-action"
              disabled={nextDeckCards.length === 0}
              onClick={() => startSession(nextDeckCards)}
            >
              Continue deck
            </button>
            <Link className="quiet-action" to={`/decks/${deck.slug}`}>
              Stop
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const currentState = getCardState(states, currentCard.id);

  return (
    <section className="page study-page">
      <Link className="back-link" to={`/decks/${deck.slug}`}>
        <ArrowLeft aria-hidden="true" size={17} />
        {deck.title}
      </Link>

      <div className="study-header">
        <div>
          <span className="session-kicker">{mode === "review" ? "Review weak cards" : "Quiz"}</span>
          <h1>{currentCard.question}</h1>
        </div>
        <div className="session-progress">
          <strong>
            {Math.min(currentIndex + 1, sessionCards.length)} / {sessionCards.length}
          </strong>
          <span>Batch</span>
        </div>
      </div>

      <div className="study-card">
        <div className="study-card-toolbar">
          <span>{currentCard.type === "true_false" ? "True/False" : "Multiple choice"}</span>
          <div>
            <button
              className={`icon-button ${currentState.starred ? "is-active" : ""}`}
              onClick={() => void toggleStar()}
              aria-label={currentState.starred ? "Unstar card" : "Star card"}
              title={currentState.starred ? "Unstar" : "Star"}
            >
              <Star aria-hidden="true" size={18} />
            </button>
            <button
              className={`icon-button ${currentState.hidden ? "is-active danger" : ""}`}
              onClick={() => void toggleHidden()}
              aria-label={currentState.hidden ? "Unhide card" : "Hide card"}
              title={currentState.hidden ? "Unhide" : "Hide"}
            >
              <EyeOff aria-hidden="true" size={18} />
            </button>
          </div>
        </div>

        <div className="answer-grid">
          {currentCard.choices.map((choice) => {
            const isSelected = grade?.selectedAnswer === choice;
            const isCorrectAnswer = grade && grade.correctAnswer === choice;
            return (
              <button
                key={choice}
                className={`answer-button ${isSelected ? "is-selected" : ""} ${isCorrectAnswer ? "is-correct" : ""}`}
                disabled={Boolean(grade)}
                onClick={() => void chooseAnswer(choice)}
              >
                {choice}
              </button>
            );
          })}
        </div>

        {grade ? (
          <div className={`grade-panel ${grade.isCorrect ? "correct" : "incorrect"}`}>
            {grade.isCorrect ? <CheckCircle2 aria-hidden="true" size={22} /> : <XCircle aria-hidden="true" size={22} />}
            <div>
              <strong>{grade.isCorrect ? "Correct" : "Not quite"}</strong>
              <p>
                Answer: {grade.correctAnswer}
                {currentCard.explanation ? ` - ${currentCard.explanation}` : ""}
              </p>
            </div>
            <button className="primary-action" onClick={() => void goNext()}>
              {currentIndex + 1 >= sessionCards.length ? "Finish batch" : "Next card"}
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
};
