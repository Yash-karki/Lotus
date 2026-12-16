"use client";

import { ArrowRight } from "lucide-react";

interface SkipIntroProps {
  onClick: () => void;
}

export default function SkipIntro({
  onClick,
}: SkipIntroProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="absolute bottom-8 right-6 z-[50] flex items-center gap-3 rounded-full border border-white/30 bg-black/20 px-5 py-3 text-xs uppercase tracking-[0.12em] text-white backdrop-blur-lg transition-colors hover:bg-white/15 md:bottom-10 md:right-10"
    >
      Skip Intro

      <ArrowRight size={15} />
    </button>
  );
}