import { EyeOff, Star } from "lucide-react";
import { getCardState, masteryLabel, performanceTone } from "../lib/studyLogic";
import { defaultCardState } from "../data/seedData";
import type { Card, UserCardState } from "../types";
import { PerformanceMark } from "./PerformanceMark";

type CardListRowProps = {
  card: Card;
  states: Record<string, UserCardState>;
  onUpdateState: (state: UserCardState) => void;
};

export const CardListRow = ({ card, states, onUpdateState }: CardListRowProps) => {
  const state = getCardState(states, card.id);
  const tone = performanceTone(state.mastery, state.attempts);

  return (
    <article className={`card-row ${state.hidden ? "is-hidden" : ""}`}>
      <div className={`card-row-status tone-${tone}`} aria-label={masteryLabel(state.mastery, state.attempts)} />
      <div className="card-row-body">
        <div className="card-row-meta">
          <span>{card.type === "true_false" ? "True/False" : "Multiple choice"}</span>
          <PerformanceMark mastery={state.mastery} attempts={state.attempts} />
        </div>
        <h3>{card.question}</h3>
        <p>{card.answer}</p>
      </div>
      <div className="card-row-actions">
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
