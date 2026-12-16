import { ArrowDown } from "lucide-react";

export default function ScrollIndicator() {
  return (
    <div
      aria-hidden="true"
      className="flex flex-col items-center gap-3"
    >
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-white/85">
        Scroll to Discover
      </p>

      <div className="flex h-12 w-7 items-center justify-center rounded-full border border-white/50">
        <ArrowDown
          size={15}
          strokeWidth={1.5}
          className="animate-scroll-indicator"
        />
      </div>
    </div>
  );
}