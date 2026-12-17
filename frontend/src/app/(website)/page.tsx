import HotelExperience from "@/components/animations/HotelExperience";
import { Photo, More } from "@/components/Editorial";
import { rooms, price } from "@/data/stay";
import Link from "next/link";
export default function Home() {
  return (
    <main className="paper">
      <HotelExperience />
      <section id="welcome" className="wrap houseIntro">
        <div>
          <p className="kicker">The house</p>
          <h2>
            A room upstairs.
            <br />A table downstairs.
            <br />
            <em>Time in between.</em>
          </h2>
        </div>
        <div className="houseNote">
          <p>
            Leave the bags in your room and come down for a coffee. There’s a
            garden pool for the afternoon, a table for dinner, and breakfast
            when you wake.
          </p>
          <More to="/about">Meet LOTUS</More>
        </div>
      </section>
      <section className="wrap roomEdit">
        <div className="editorHeading">
          <div>
            <p className="kicker">Your room</p>
            <h2>Settle in.</h2>
          </div>
          <More to="/rooms">All rooms & suites</More>
        </div>
        <div className="roomPair">
          {[rooms[2], rooms[3]].map((r, i) => (
            <article key={r.slug}>
              <Link href={"/rooms/" + r.slug}>
                <Photo photo={r.photo} name={r.name} />
              </Link>
              <div className="caption">
                <span>
                  0{i + 1} / {r.area} m²
                </span>
                <span>Up to {r.guests} guests</span>
              </div>
              <h3>
                <Link href={"/rooms/" + r.slug}>{r.name}</Link>
              </h3>
              <p>{r.text}</p>
              <More to={"/rooms/" + r.slug}>
                Explore room · from {price(r.rate)}
              </More>
            </article>
          ))}
        </div>
      </section>
      <section className="diningEdit">
        <div className="wrap diningGrid">
          <div>
            <p className="kicker">The dining room</p>
            <h2>
              Make an evening
              <br />
              of <em>dinner.</em>
            </h2>
            <p>
              Pull up a chair for the seasonal menu. Stay for another course, or
              leave a little room for breakfast.
            </p>
            <dl className="serviceTimes">
              <div>
                <dt>Breakfast</dt>
                <dd>7 – 10:30 am</dd>
              </div>
              <div>
                <dt>Dinner service</dt>
                <dd>Until 10:30 pm</dd>
              </div>
            </dl>
            <More to="/amenities">Dining at LOTUS</More>
          </div>
          <figure>
            <Photo photo="table" name="Dinner served with wine at the table" />
            <figcaption>At the table, together.</figcaption>
          </figure>
        </div>
      </section>
      <section className="wrap quietEdit">
        <figure>
          <Photo photo="pool" name="Garden swimming pool" />
          <figcaption>The garden pool · Open from 7 am</figcaption>
        </figure>
        <div>
          <p className="kicker">Between plans</p>
          <h2>
            Take the
            <br />
            afternoon off.
          </h2>
          <p>
            A few laps, a treatment at the spa, or simply a seat in the shade.
            Leave part of the day unplanned.
          </p>
          <More to="/amenities">Pool, spa & lounge</More>
        </div>
      </section>
      <section className="wrap stayStrip">
        <p className="kicker">Stay a little longer</p>
        <h2>
          Three nights.
          <br />
          No hurry.
        </h2>
        <div>
          <p>
            Breakfast each morning and 10% off our sample room rate when you
            stay three nights or more.
          </p>
          <More to="/offers">Explore longer stays</More>
        </div>
      </section>
    </main>
  );
}
