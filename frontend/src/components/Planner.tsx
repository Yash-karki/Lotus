"use client";
import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { rooms, price, quote } from "@/data/stay";
import { Photo } from "./Editorial";

const stages = [
  "Dates",
  "Choose a room",
  "Guest details",
  "Review",
  "Your stay plan",
];
const paths = [
  "/booking",
  "/booking/select-room",
  "/booking/guest-details",
  "/booking/review",
  "/booking/confirmation",
];
const key = "lotus-plan";
const day = 86400000;
function iso(time: number) {
  return new Date(time).toISOString().slice(0, 10);
}
function localDay() {
  const d = new Date();
  return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
}
function dateLabel(date: string) {
  return new Date(date).toLocaleDateString("en-GB", {
    dateStyle: "medium",
    timeZone: "UTC",
  });
}
type Plan = {
  arrival: string;
  departure: string;
  guests: number;
  slug: string;
  name: string;
  request: string;
  complete: boolean;
};
const initial: Plan = {
  arrival: "",
  departure: "",
  guests: 2,
  slug: "",
  name: "",
  request: "",
  complete: false,
};
export default function Planner({ step }: { step: number }) {
  const router = useRouter();
  const params = useSearchParams();
  const [plan, set] = useState<Plan>();
  const [today, setToday] = useState("");
  const [error, report] = useState("");
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const start = localDay();
      setToday(iso(start));
      let data = { ...initial };
      try {
        data = {
          ...initial,
          ...JSON.parse(sessionStorage.getItem(key) || "{}"),
        };
      } catch {}
      const nights = Number(params.get("nights"));
      const preferred = rooms.find((r) => r.slug === params.get("room"));
      if (
        !data.arrival ||
        data.arrival < iso(start) ||
        !data.departure ||
        data.departure <= data.arrival
      ) {
        data = { ...initial, arrival: iso(start), departure: iso(start + day) };
      }
      if (preferred) {
        data.slug = preferred.slug;
        data.guests = Math.min(data.guests, preferred.guests);
      }
      if ([3, 7].includes(nights))
        data.departure = iso(Date.parse(data.arrival) + nights * day);
      const validRoom = rooms.some(
        (r) => r.slug === data.slug && r.guests >= data.guests,
      );
      if (
        (step > 1 && !validRoom) ||
        (step > 2 && !data.name.trim()) ||
        (step === 4 && !data.complete)
      ) {
        router.replace("/booking");
        return;
      }
      set(data);
    });
    return () => cancelAnimationFrame(frame);
  }, [params, router, step]);
  if (!plan) return <p className="preparing">Preparing your stay…</p>;
  const { arrival, departure, guests, slug, name, request } = plan;
  const room = rooms.find((r) => r.slug === slug);
  const nights =
    Math.max(0, (Date.parse(departure) - Date.parse(arrival)) / day) || 0;
  const { offer, base, discount, total } = quote(room ?? rooms[0], nights);
  function update(changes: Partial<Plan>) {
    set({ ...plan!, ...changes, complete: false });
  }
  function go(next: number, changes: Partial<Plan> = {}) {
    try {
      sessionStorage.setItem(
        key,
        JSON.stringify({ ...plan, ...changes, complete: next === 4 }),
      );
    } catch {
      report("Allow tab storage in your browser to continue.");
      return;
    }
    router.push(paths[next]);
  }
  const summary = [
    name,
    room?.name,
    arrival && dateLabel(arrival),
    departure && dateLabel(departure),
    nights + " night" + (nights === 1 ? "" : "s"),
    guests + " guest" + (guests === 1 ? "" : "s"),
    offer?.name,
    price(total) + " estimated",
    request,
  ]
    .filter(Boolean)
    .join("\n");
  return (
    <main className="paper planner">
      <div className="wrap planning">
        <section>
          <p className="kicker">Plan your stay · 0{step + 1} / 05</p>
          <h1>{stages[step]}</h1>
          <p>
            Sample rates only.{" "}
            {step === 4
              ? "Your plan is saved in this tab. No reservation has been made."
              : "No reservation or payment will be made."}
          </p>
          {step === 0 && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                go(1);
              }}
            >
              <div className="dates">
                <label>
                  Check-in
                  <input
                    required
                    type="date"
                    min={today}
                    value={arrival}
                    onChange={(e) => {
                      const date = e.target.value;
                      update({
                        arrival: date,
                        departure:
                          date && date >= departure
                            ? iso(Date.parse(date) + day * Math.max(1, nights))
                            : departure,
                      });
                    }}
                  />
                </label>
                <label>
                  Check-out
                  <input
                    required
                    type="date"
                    min={arrival ? iso(Date.parse(arrival) + day) : today}
                    value={departure}
                    onChange={(e) => update({ departure: e.target.value })}
                  />
                </label>
              </div>
              <label>
                Guests per room
                <select
                  value={guests}
                  onChange={(e) => {
                    const n = Number(e.target.value);
                    update({
                      guests: n,
                      slug: room && room.guests < n ? "" : slug,
                    });
                  }}
                >
                  {[1, 2, 3, 4].map((n) => (
                    <option key={n} value={n}>
                      {n} guest{n > 1 ? "s" : ""}
                    </option>
                  ))}
                </select>
              </label>
              <button className="action">Choose a room</button>
            </form>
          )}
          {step === 1 && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                go(2);
              }}
            >
              {rooms
                .filter((r) => r.guests >= guests)
                .map((r) => (
                  <label key={r.slug} className="option">
                    <input
                      type="radio"
                      name="room"
                      required
                      checked={r.slug === slug}
                      onChange={() => update({ slug: r.slug })}
                    />
                    <Photo {...r} />
                    <span>
                      {r.name}
                      <small>
                        {r.area} m² · Up to {r.guests} guests
                      </small>
                    </span>
                    <strong>{price(quote(r, nights).total)}</strong>
                  </label>
                ))}
              <p>Prices cover the full stay.</p>
              <button className="action">Continue</button>
            </form>
          )}
          {step === 2 && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!name.trim()) {
                  report("Enter your name.");
                  return;
                }
                go(3, { name: name.trim() });
              }}
            >
              <label>
                Guest name
                <input
                  autoComplete="name"
                  maxLength={90}
                  required
                  value={name}
                  onChange={(e) => update({ name: e.target.value })}
                />
              </label>
              <label>
                Special requests (optional)
                <textarea
                  maxLength={500}
                  rows={3}
                  value={request}
                  onChange={(e) => update({ request: e.target.value })}
                />
              </label>
              <p>Your details stay in this browser tab.</p>
              <button className="action">Review your stay</button>
            </form>
          )}
          {step >= 3 && (
            <div className="review">
              <h2>{name}</h2>
              <p>{request}</p>
              <p>Check-in from 2 pm · Check-out by noon</p>
              {step === 3 ? (
                <button className="action" onClick={() => go(4)}>
                  Save stay plan
                </button>
              ) : (
                <>
                  <a
                    className="action"
                    download="LOTUS-stay.txt"
                    href={
                      "data:text/plain;charset=utf-8," +
                      encodeURIComponent(
                        "LOTUS — Stay plan only, no reservation\n" + summary,
                      )
                    }
                  >
                    Download plan
                  </a>
                  <button
                    className="back"
                    onClick={() => {
                      sessionStorage.removeItem(key);
                      router.push("/booking");
                    }}
                  >
                    Clear & start again
                  </button>
                </>
              )}
            </div>
          )}
          {step > 0 && step < 4 && (
            <button className="back" onClick={() => go(step - 1)}>
              Back to {stages[step - 1].toLowerCase()}
            </button>
          )}
          {error && <p role="alert">{error}</p>}
        </section>
        <aside>
          <Photo
            {...(room ?? { name: "Garden pool", photo: "pool" })}
            priority
          />
          <h2>{room?.name ?? "Your stay"}</h2>
          {nights > 0 && (
            <>
              <p>
                {dateLabel(arrival)} – {dateLabel(departure)}
              </p>
              <p>
                {nights} night{nights !== 1 ? "s" : ""} · {guests} guest
                {guests > 1 ? "s" : ""} · Breakfast included
              </p>
              {room && (
                <>
                  <div className="line">
                    <span>
                      {price(room.rate)} × {nights}
                    </span>
                    {price(base)}
                  </div>
                  {offer && (
                    <div className="line">
                      <span>{offer.name}</span>−{price(discount)}
                    </div>
                  )}
                  <div className="line">
                    <strong>Estimated total</strong>
                    <strong>{price(total)}</strong>
                  </div>
                </>
              )}
              {!room && offer && (
                <p>{offer.percent}% long-stay discount applied</p>
              )}
            </>
          )}
          <Link href="/cancellation-policy">Cancellation information</Link>
        </aside>
      </div>
    </main>
  );
}
