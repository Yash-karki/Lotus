"use client";

import { useEffect } from "react";

interface ErrorPageProps {
  error: unknown;
  retry: () => void;
}

export default function ErrorPage({
  error,
  retry,
}: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-[100svh] flex-col items-center justify-center bg-obsidian px-6 text-center text-white">
      <p className="eyebrow text-gold">
        LOTUS
      </p>

      <h1 className="mt-6 font-heading text-5xl md:text-7xl">
        Something Went Wrong.
      </h1>

      <p className="mt-5 max-w-md text-base leading-relaxed text-white/75">
        We encountered an unexpected issue.
        Please try again.
      </p>

      <button
        type="button"
        onClick={() => retry()}
        className="mt-8 rounded-full bg-gold px-7 py-3 text-[15px] font-semibold text-obsidian"
      >
        Try Again
      </button>
    </main>
  );
}
