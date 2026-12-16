
"use client";

import Image from "next/image";

interface AnimationLoaderProps {
  progress: number;
  onSkip: () => void;
}

export default function AnimationLoader({
  progress,
  onSkip,
}: AnimationLoaderProps) {
  const safeProgress = Math.max(
    0,
    Math.min(100, progress)
  );

  return (
    <div
      role="status"
      aria-label="Loading hotel experience"
      className="
        absolute inset-0 z-[60]
        flex flex-col
        items-center justify-center
        bg-[#121310]
        px-6
        text-center
      "
    >
      <Image
        src="/branding/lotus-logo.png"
        alt="LOTUS Hotel"
        width={180}
        height={110}
        priority
        className="
          mb-12 h-auto
          w-[150px]
          object-contain
          md:w-[180px]
        "
      />

      <p
        className="
          mb-6 text-xs
          uppercase
          tracking-[0.18em]
          text-[#c6a66b]
        "
      >
        Preparing your experience
      </p>

      <div
        role="progressbar"
        aria-valuenow={safeProgress}
        aria-valuemin={0}
        aria-valuemax={100}
        className="
          h-px w-56
          overflow-hidden
          bg-white/15
        "
      >
        <div
          className="
            h-full bg-[#c6a66b]
            transition-[width]
            duration-300
          "
          style={{
            width: `${safeProgress}%`,
          }}
        />
      </div>

      <span
        className="
          mt-5 text-[13px]
          tabular-nums
          text-white/70
        "
      >
        {Math.round(safeProgress)}%
      </span>

      <button
        type="button"
        onClick={onSkip}
        className="
          absolute bottom-10
          text-xs
          uppercase
          tracking-[0.12em]
          text-white/75
          transition-colors
          hover:text-white
        "
      >
        Skip Experience
      </button>
    </div>
  );
}
