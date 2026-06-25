import type { EditableCardFields, UserCardState } from "../types";

const STORAGE_KEY = "advanced-gouge-card-state:v1";
const CARD_EDIT_STORAGE_KEY = "advanced-gouge-card-edits:v1";

export const loadLocalStates = (): Record<string, UserCardState> => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, UserCardState>) : {};
  } catch {
    return {};
  }
};

export const saveLocalStates = (states: Record<string, UserCardState>) => {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(states));
};

export const loadLocalCardEdits = (): Record<string, EditableCardFields> => {
  try {
    const raw = window.localStorage.getItem(CARD_EDIT_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, EditableCardFields>) : {};
  } catch {
    return {};
  }
};

export const saveLocalCardEdits = (cards: Record<string, EditableCardFields>) => {
  window.localStorage.setItem(CARD_EDIT_STORAGE_KEY, JSON.stringify(cards));
};
