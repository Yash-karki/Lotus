export const metadata = { title: "Rooms & Suites" };
import { Intro, Photo, More } from "@/components/Editorial";
import { rooms, price } from "@/data/stay";
import Link from "next/link";
export default function Rooms() {
  return (
    <main className="paper">
      <Intro label="The rooms" title="Find your own corner.">
        From a room for two to a suite with space for everyone. Breakfast comes
        with every stay.
      </Intro>
      <div className="wrap roomFacts">
        <span>King beds</span>
        <span>Breakfast included</span>
        <span>Check-in from 2 pm</span>
        <span>Five room types</span>
      </div>
      <section className="wrap roomDirectory">
        {rooms.map((r, i) => (
          <article key={r.slug}>
            <Link href={"/rooms/" + r.slug}>
              <Photo photo={r.photo} name={r.name} priority={!i} />
            </Link>
            <div className="roomInformation">
              <div className="caption">
                <span>Room collection / 0{i + 1}</span>
                <span>{r.area} m²</span>
              </div>
              <h2>{r.name}</h2>
              <p>{r.text}</p>
              <dl className="serviceTimes">
                <div>
                  <dt>Guests</dt>
                  <dd>Up to {r.guests}</dd>
                </div>
                <div>
                  <dt>In your room</dt>
                  <dd>{r.extra}</dd>
                </div>
              </dl>
              <div className="roomBottom">
                <span>
                  From <strong>{price(r.rate)}</strong>
                  <small>per night · sample rate</small>
                </span>
                <More to={"/rooms/" + r.slug}>Discover</More>
              </div>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
