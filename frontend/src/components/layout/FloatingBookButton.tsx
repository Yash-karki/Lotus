"use client";

import Link from "next/link";

import { CalendarDays } from "lucide-react";

import { useAnimationStore } from "@/store/animationStore";

interface FloatingBookButtonProps {
  enabled?: boolean;
}

export default function FloatingBookButton({
  enabled = false,
}: FloatingBookButtonProps) {
  const phase = useAnimationStore(
    (state) => state.phase
  );

  if (
    !enabled ||
    phase !== "completed"
  ) {
    return null;
  }

  return (
    <Link
      href="/booking"
      className="animate-fade-up fixed bottom-6 right-6 z-[100] flex items-center gap-3 rounded-full bg-gold px-6 py-4 text-[15px] font-semibold text-obsidian shadow-xl"
    >
      <CalendarDays size={18} />

      Book Your Stay
    </Link>
  );
}