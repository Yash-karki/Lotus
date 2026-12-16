"use client";
import { useEffect, useRef, useState } from "react";
import { X, ArrowLeft, ArrowRight } from "lucide-react";
import { photos, rooms } from "@/data/stay";
import { Photo } from "./Editorial";
import { useSmoothScroll } from "@/providers/SmoothScrollProvider";

export default function Gallery() {
  const modal = useRef<HTMLDialogElement>(null);
  const { stop, start } = useSmoothScroll();
  const [filter, setFilter] = useState("All");
  const [i, set] = useState(0);
  useEffect(() => {
    const dialog = modal.current;
    return () => {
      if (dialog?.open) {
        dialog.close();
        start();
      }
    };
  }, [start]);
  const items = photos.filter((p) => {
    if (filter === "All") return true;
    if (filter === "Rooms") return rooms.some((room) => room.photo === p.photo);
    if (filter === "Wellness") return ["pool", "spa"].includes(p.photo);
    return ["restaurant", "coffee", "table", "lounge"].includes(p.photo);
  });
  function move(n: number) {
    set((i + n + items.length) % items.length);
  }
  return (
    <div className="wrap">
      <div className="filters">
        {["All", "Rooms", "Dining", "Wellness"].map((f) => (
          <button
            key={f}
            aria-pressed={f === filter}
            onClick={() => {
              set(0);
              setFilter(f);
            }}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="collection">
        {items.map((p, index) => (
          <button
            key={p.photo}
            onClick={() => {
              set(index);
              modal.current?.showModal();
              stop();
            }}
          >
            <Photo {...p} priority={index < 2} />
            <span>{p.name}</span>
          </button>
        ))}
      </div>
      <dialog
        ref={modal}
        aria-label="Photo viewer"
        onClose={start}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
      >
        <button
          className="dismiss"
          aria-label="Close photo"
          onClick={() => modal.current?.close()}
        >
          <X />
        </button>
        <Photo {...items[i]} />
        <div className="pager">
          <button aria-label="Previous photo" onClick={() => move(-1)}>
            <ArrowLeft />
          </button>
          <span aria-live="polite">
            {items[i].name} · {i + 1} / {items.length}
          </span>
          <button aria-label="Next photo" onClick={() => move(1)}>
            <ArrowRight />
          </button>
        </div>
      </dialog>
    </div>
  );
}
