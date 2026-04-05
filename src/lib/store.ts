"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  User,
  ConstitutionType,
  CharacterState,
  HealthCheck,
  ChatMessage,
  CheckFormData,
} from "./types";
import { calculateFatigueScore, scoreToMood } from "./scoring";

interface AppState {
  // ユーザー
  user: User | null;
  setUser: (user: User) => void;

  // 体質診断
  constitution: ConstitutionType | null;
  setConstitution: (type: ConstitutionType) => void;
  diagnosisCompleted: boolean;
  setDiagnosisCompleted: (v: boolean) => void;

  // キャラクター
  character: CharacterState | null;
  initCharacter: (type: ConstitutionType) => void;
  addEvolutionPoints: (points: number) => void;

  // 疲労チェック履歴
  healthChecks: HealthCheck[];
  addHealthCheck: (data: CheckFormData) => HealthCheck;
  latestScore: number | null;
  consecutiveChecks: number;

  // チャット履歴
  chatMessages: ChatMessage[];
  addChatMessage: (msg: Omit<ChatMessage, "id" | "createdAt">) => void;
  clearChat: () => void;

  // カート（簡易）
  cartProductIds: string[];
  addToCart: (productId: string) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // ユーザー
      user: null,
      setUser: (user) => set({ user }),

      // 体質診断
      constitution: null,
      setConstitution: (type) => set({ constitution: type }),
      diagnosisCompleted: false,
      setDiagnosisCompleted: (v) => set({ diagnosisCompleted: v }),

      // キャラクター
      character: null,
      initCharacter: (type) =>
        set({
          character: {
            type,
            stage: 1,
            evolutionPoints: 0,
            mood: "normal",
          },
        }),
      addEvolutionPoints: (points) => {
        const { character } = get();
        if (!character) return;
        const newPoints = character.evolutionPoints + points;
        let newStage = character.stage;
        if (newStage === 1 && newPoints >= 100) newStage = 2;
        if (newStage === 2 && newPoints >= 500) newStage = 3;
        set({
          character: {
            ...character,
            evolutionPoints: newPoints,
            stage: newStage as 1 | 2 | 3,
          },
        });
      },

      // 疲労チェック
      healthChecks: [],
      latestScore: null,
      consecutiveChecks: 0,
      addHealthCheck: (data) => {
        const score = calculateFatigueScore(data);
        const mood = scoreToMood(score);
        const check: HealthCheck = {
          id: crypto.randomUUID(),
          userId: get().user?.id || "guest",
          checkType: "regular",
          fatigueScore: score,
          sleepQuality: data.sleepQuality,
          moodScore: data.mood,
          symptoms: data.selectedSymptoms,
          comparedToLast: data.comparedToLast,
          createdAt: new Date().toISOString(),
        };
        const { character } = get();
        set((state) => ({
          healthChecks: [...state.healthChecks, check],
          latestScore: score,
          consecutiveChecks: state.consecutiveChecks + 1,
          character: character ? { ...character, mood } : null,
        }));
        return check;
      },

      // チャット
      chatMessages: [],
      addChatMessage: (msg) =>
        set((state) => ({
          chatMessages: [
            ...state.chatMessages,
            {
              ...msg,
              id: crypto.randomUUID(),
              createdAt: new Date().toISOString(),
            },
          ],
        })),
      clearChat: () => set({ chatMessages: [] }),

      // カート
      cartProductIds: [],
      addToCart: (id) =>
        set((state) => ({
          cartProductIds: [...state.cartProductIds, id],
        })),
      removeFromCart: (id) =>
        set((state) => ({
          cartProductIds: state.cartProductIds.filter((x) => x !== id),
        })),
      clearCart: () => set({ cartProductIds: [] }),
    }),
    {
      name: "teate-pharmacy-store",
    }
  )
);
