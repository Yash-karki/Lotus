"use client";

import { useAnimationStore } from "@/store/animationStore";

export default function useIntroPlayed() {
  const introPlayed = useAnimationStore(
    (state) => state.introPlayed
  );

  const setIntroPlayed = useAnimationStore(
    (state) => state.setIntroPlayed
  );

  return {
    introPlayed,
    markIntroPlayed: () => setIntroPlayed(true),
    resetIntro: () => setIntroPlayed(false),
  };
}
