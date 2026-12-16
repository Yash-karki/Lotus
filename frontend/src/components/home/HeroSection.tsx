"use client";
import { forwardRef } from "react";
import { ArrowDown } from "lucide-react";
const HeroSection = forwardRef<
  HTMLDivElement,
  { visible?: boolean; showScrollIndicator?: boolean }
>(function HeroSection({ visible = true, showScrollIndicator = true }, ref) {
  return (
    <div
      ref={ref}
      className="opening"
      style={{ visibility: visible ? "visible" : "hidden" }}
    >
      <div>
        <p className="kicker">Lotus Hotel</p>
        <h1>
          The Art of
          <br />
          <em>Staying.</em>
        </h1>
      </div>
      {showScrollIndicator && (
        <span className="scrollCue">
          <ArrowDown size={16} /> Scroll to explore
        </span>
      )}
    </div>
  );
});
export default HeroSection;
