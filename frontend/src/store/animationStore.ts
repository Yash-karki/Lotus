
import { create } from "zustand";

import type {
  AnimationState,
  AnimationPhase,
} from "@/types/animation";

const initialState = {
  phase: "loading" as AnimationPhase,

  progress: 0,
  currentFrame: 0,
  loadingProgress: 0,

  isReady: false,
  introPlayed: false,
};

export const useAnimationStore =
  create<AnimationState>((set) => ({
    ...initialState,

    setPhase: (phase) => set({ phase }),

    setProgress: (progress) =>
      set({
        progress: Math.max(0, Math.min(1, progress)),
      }),

    setCurrentFrame: (currentFrame) =>
      set({ currentFrame }),

    setLoadingProgress: (loadingProgress) =>
      set({
        loadingProgress: Math.max(
          0,
          Math.min(100, loadingProgress)
        ),
      }),

    setReady: (isReady) => set({ isReady }),

    setIntroPlayed: (introPlayed) =>
      set({ introPlayed }),

    reset: () => set({ ...initialState }),
  }));
