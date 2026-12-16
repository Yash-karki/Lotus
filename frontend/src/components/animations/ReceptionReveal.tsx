"use client";

import { forwardRef, type RefObject } from "react";

interface ReceptionRevealProps {
  contentRef?: RefObject<HTMLDivElement | null>;
}

const ReceptionReveal = forwardRef<HTMLDivElement, ReceptionRevealProps>(
  function ReceptionReveal({ contentRef }, ref) {
    return (
      <div
        ref={contentRef ?? ref}
        className="
        pointer-events-none
        absolute inset-0 z-30
        flex flex-col
        items-center justify-end
        px-6 pb-20
        text-center
        md:pb-24
      "
        style={{
          opacity: 0,
          visibility: "hidden",
        }}
      >
        <div
          className="
          mb-5 h-px w-16
          bg-[#c6a66b]
        "
        />

        <p
          className="
          mb-4 text-xs
          uppercase
          tracking-[0.2em]
          text-[#e4c994]
        "
        >
          The front desk
        </p>

        <h2
          className="
          font-display
          text-[clamp(3rem,6vw,6.5rem)]
          font-light
          leading-none
          text-white
        "
        >
          Welcome to LOTUS.
        </h2>

        
      </div>
    );
  },
);

export default ReceptionReveal;
