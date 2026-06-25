import { EyeOff, Pencil, Save, Star, X } from "lucide-react";
import { useState } from "react";
import { getCardState, masteryLabel, performanceTone } from "../lib/studyLogic";
import { defaultCardState } from "../data/seedData";
import type { Card, UserCardState } from "../types";
import { PerformanceMark } from "./PerformanceMark";

type CardListRowProps = {
  card: Card;
  states: Record<string, UserCardState>;
  onUpdateCard: (card: Card) => void;
  onUpdateState: (state: UserCardState) => void;
};

export const CardListRow = ({ card, states, onUpdateCard, onUpdateState }: CardListRowProps) => {
  const state = getCardState(states, card.id);
  const tone = performanceTone(state.mastery, state.attempts);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState({
    question: card.question,
    answer: card.answer,
    type: card.type,
    choices: card.choices.join("\n"),
    explanation: card.explanation ?? ""
  });

  const startEditing = () => {
    setDraft({
      question: card.question,
      answer: card.answer,
      type: card.type,
      choices: card.choices.join("\n"),
      explanation: card.explanation ?? ""
    });
    setEditing(true);
  };

  const saveEdit = () => {
    const choices =
      draft.type === "true_false"
        ? ["True", "False"]
        : Array.from(new Set([draft.answer, ...draft.choices.split(/\r?\n/)].map((choice) => choice.trim()).filter(Boolean)));
    onUpdateCard({
      ...card,
      question: draft.question.trim(),
      answer: draft.answer.trim(),
      type: draft.type,
      choices,
      explanation: draft.explanation.trim() || undefined
    });
    setEditing(false);
  };

  return (
    <article className={`card-row ${state.hidden ? "is-hidden" : ""}`}>
      <div className={`card-row-status tone-${tone}`} aria-label={masteryLabel(state.mastery, state.attempts)} />
      <div className="card-row-body">
        <div className="card-row-meta">
          <span>{card.type === "true_false" ? "True/False" : "Multiple choice"}</span>
          <PerformanceMark mastery={state.mastery} attempts={state.attempts} />
        </div>
        {editing ? (
          <div className="card-edit-form">
            <label>
              Question
              <textarea value={draft.question} onChange={(event) => setDraft({ ...draft, question: event.target.value })} />
            </label>
            <label>
              Answer
              <input value={draft.answer} onChange={(event) => setDraft({ ...draft, answer: event.target.value })} />
            </label>
            <label>
              Type
              <select
                value={draft.type}
                onChange={(event) =>
                  setDraft({ ...draft, type: event.target.value as Card["type"], choices: event.target.value === "true_false" ? "True\nFalse" : draft.choices })
                }
              >
                <option value="multiple_choice">Multiple choice</option>
                <option value="true_false">True/False</option>
              </select>
            </label>
            <label>
              Choices
              <textarea value={draft.choices} onChange={(event) => setDraft({ ...draft, choices: event.target.value })} />
            </label>
            <label>
              Explanation
              <textarea value={draft.explanation} onChange={(event) => setDraft({ ...draft, explanation: event.target.value })} />
            </label>
          </div>
        ) : (
          <>
            <h3>{card.question}</h3>
            <p>{card.answer}</p>
          </>
        )}
      </div>
      <div className="card-row-actions">
        {editing ? (
          <>
            <button className="icon-button is-active" aria-label="Save card edit" title="Save" onClick={saveEdit}>
              <Save aria-hidden="true" size={18} />
            </button>
            <button className="icon-button" aria-label="Cancel card edit" title="Cancel" onClick={() => setEditing(false)}>
              <X aria-hidden="true" size={18} />
            </button>
          </>
        ) : (
          <button className="icon-button" aria-label="Edit card" title="Edit" onClick={startEditing}>
            <Pencil aria-hidden="true" size={18} />
          </button>
        )}
        <button
          className={`icon-button ${state.starred ? "is-active" : ""}`}
          aria-label={state.starred ? "Unstar card" : "Star card"}
          title={state.starred ? "Unstar" : "Star"}
          onClick={() => onUpdateState({ ...state, starred: !state.starred })}
        >
          <Star aria-hidden="true" size={18} />
        </button>
        <button
          className={`icon-button ${state.hidden ? "is-active danger" : ""}`}
          aria-label={state.hidden ? "Unhide card" : "Hide card"}
          title={state.hidden ? "Unhide" : "Hide"}
          onClick={() => onUpdateState({ ...(states[card.id] ?? defaultCardState(card.id)), hidden: !state.hidden })}
        >
          <EyeOff aria-hidden="true" size={18} />
        </button>
      </div>
    </article>
  );
};
