"use client";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { rooms } from "@/data/stay";
import { RoomSpread } from "@/components/Editorial";
export default function RoomBook() {
  const [i, set] = useState(2);
  return (
    <section id="welcome" className="wrap book">
      <div className="bar">
        <p className="kicker">Rooms & suites</p>
        <div className="pager">
          <button
            aria-label="Previous room"
            onClick={() => set((i + rooms.length - 1) % rooms.length)}
          >
            <ArrowLeft />
          </button>
          <span>
            0{i + 1} / 0{rooms.length}
          </span>
          <button
            aria-label="Next room"
            onClick={() => set((i + 1) % rooms.length)}
          >
            <ArrowRight />
          </button>
        </div>
      </div>
      <div aria-live="polite">
        <RoomSpread key={i} room={rooms[i]} />
      </div>
    </section>
  );
}
