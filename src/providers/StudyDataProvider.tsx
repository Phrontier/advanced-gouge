import type { ReactNode } from "react";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { seedCards, seedDecks } from "../data/seedData";
import { loadLocalStates, saveLocalStates } from "../lib/storage";
import { mapCard, mapDeck, mapState, stateToRow, supabase } from "../lib/supabase";
import type { Card, Deck, SessionAnswer, StudyMode, UserCardState } from "../types";
import { useAuth } from "./AuthProvider";

type StudyDataContextValue = {
  decks: Deck[];
  cards: Card[];
  states: Record<string, UserCardState>;
  loading: boolean;
  usingSeedData: boolean;
  getDeckCards: (deckId: string) => Card[];
  updateCardState: (state: UserCardState) => Promise<void>;
  updateManyCardStates: (nextStates: UserCardState[]) => Promise<void>;
  recordStudySession: (deckId: string, mode: StudyMode, answers: SessionAnswer[]) => Promise<void>;
};

const StudyDataContext = createContext<StudyDataContextValue | null>(null);

const stateRecord = (states: UserCardState[]) =>
  states.reduce<Record<string, UserCardState>>((record, state) => {
    record[state.cardId] = state;
    return record;
  }, {});

export const StudyDataProvider = ({ children }: { children: ReactNode }) => {
  const { user, configured } = useAuth();
  const [decks, setDecks] = useState<Deck[]>(seedDecks);
  const [cards, setCards] = useState<Card[]>(seedCards);
  const [states, setStates] = useState<Record<string, UserCardState>>({});
  const [loading, setLoading] = useState(true);
  const [usingSeedData, setUsingSeedData] = useState(true);

  useEffect(() => {
    let mounted = true;

    const load = async () => {
      setLoading(true);
      const localStates = loadLocalStates();

      if (!supabase || !configured) {
        if (!mounted) return;
        setDecks(seedDecks);
        setCards(seedCards);
        setStates(localStates);
        setUsingSeedData(true);
        setLoading(false);
        return;
      }

      try {
        const [deckResult, cardResult] = await Promise.all([
          supabase.from("decks").select("*").eq("published", true).order("title", { ascending: true }),
          supabase.from("cards").select("*").order("order_index", { ascending: true })
        ]);

        if (deckResult.error || cardResult.error) throw deckResult.error ?? cardResult.error;

        const remoteDecks = deckResult.data.map(mapDeck);
        const remoteCards = cardResult.data.map(mapCard);
        let remoteStates: Record<string, UserCardState> = {};

        if (user) {
          const stateResult = await supabase.from("user_card_state").select("*").eq("user_id", user.id);
          if (stateResult.error) throw stateResult.error;
          remoteStates = stateRecord(stateResult.data.map(mapState));
        }

        if (!mounted) return;
        setDecks(remoteDecks.length ? remoteDecks : seedDecks);
        setCards(remoteCards.length ? remoteCards : seedCards);
        setStates(user ? remoteStates : localStates);
        setUsingSeedData(remoteDecks.length === 0 || remoteCards.length === 0);
      } catch (error) {
        console.warn("Falling back to seed data", error);
        if (!mounted) return;
        setDecks(seedDecks);
        setCards(seedCards);
        setStates(localStates);
        setUsingSeedData(true);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    void load();
    return () => {
      mounted = false;
    };
  }, [configured, user]);

  useEffect(() => {
    saveLocalStates(states);
  }, [states]);

  const persistState = useCallback(
    async (state: UserCardState) => {
      if (!supabase || !user) return;
      const { error } = await supabase.from("user_card_state").upsert(stateToRow(state, user.id), {
        onConflict: "user_id,card_id"
      });
      if (error) console.error("Failed to persist card state", error);
    },
    [user]
  );

  const updateCardState = useCallback(
    async (state: UserCardState) => {
      setStates((current) => ({ ...current, [state.cardId]: state }));
      await persistState(state);
    },
    [persistState]
  );

  const updateManyCardStates = useCallback(
    async (nextStates: UserCardState[]) => {
      setStates((current) => {
        const next = { ...current };
        for (const state of nextStates) next[state.cardId] = state;
        return next;
      });

      if (!supabase || !user || nextStates.length === 0) return;
      const { error } = await supabase
        .from("user_card_state")
        .upsert(nextStates.map((state) => stateToRow(state, user.id)), { onConflict: "user_id,card_id" });
      if (error) console.error("Failed to persist card states", error);
    },
    [user]
  );

  const recordStudySession = useCallback(
    async (deckId: string, mode: StudyMode, answers: SessionAnswer[]) => {
      if (!supabase || !user || answers.length === 0) return;

      const { data: session, error: sessionError } = await supabase
        .from("study_sessions")
        .insert({
          user_id: user.id,
          deck_id: deckId,
          mode,
          completed_at: new Date().toISOString(),
          total_cards: answers.length,
          correct_count: answers.filter((answer) => answer.isCorrect).length
        })
        .select("id")
        .single();

      if (sessionError || !session) {
        console.error("Failed to record study session", sessionError);
        return;
      }

      const { error: answersError } = await supabase.from("study_session_answers").insert(
        answers.map((answer) => ({
          session_id: session.id,
          user_id: user.id,
          card_id: answer.cardId,
          selected_answer: answer.selectedAnswer,
          correct_answer: answer.correctAnswer,
          is_correct: answer.isCorrect
        }))
      );

      if (answersError) console.error("Failed to record session answers", answersError);
    },
    [user]
  );

  const getDeckCards = useCallback(
    (deckId: string) =>
      cards
        .filter((card) => card.deckId === deckId)
        .sort((a, b) => a.orderIndex - b.orderIndex),
    [cards]
  );

  const value = useMemo<StudyDataContextValue>(
    () => ({
      decks,
      cards,
      states,
      loading,
      usingSeedData,
      getDeckCards,
      updateCardState,
      updateManyCardStates,
      recordStudySession
    }),
    [cards, decks, getDeckCards, loading, recordStudySession, states, updateCardState, updateManyCardStates, usingSeedData]
  );

  return <StudyDataContext.Provider value={value}>{children}</StudyDataContext.Provider>;
};

export const useStudyData = () => {
  const value = useContext(StudyDataContext);
  if (!value) throw new Error("useStudyData must be used inside StudyDataProvider");
  return value;
};
