import type { UserCardState } from "../types";

const STORAGE_KEY = "advanced-gouge-card-state:v1";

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
