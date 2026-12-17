export const metadata = { title: "Longer stays" };
import { Intro, Photo, More } from "@/components/Editorial";
import { offers } from "@/data/stay";
export default function Offers() {
  return (
    <main className="paper">
      <Intro label="Longer stays" title="Keep the room a little longer.">
        Leave another morning free. These offers apply automatically when your
        dates qualify.
      </Intro>
      <section className="wrap offerEditorial">
        {offers.map((o, i) => (
          <article key={o.name}>
            <Photo
              photo={i ? "executive" : "coffee"}
              name={o.name}
              priority={!i}
            />
            <div>
              <div className="caption">
                <span>Stay offer / 0{i + 1}</span>
                <span>{o.nights}+ nights</span>
              </div>
              <h2>{o.name}</h2>
              <p>{o.text}</p>
              <dl className="serviceTimes">
                <div>
                  <dt>Room saving</dt>
                  <dd>{o.percent}%</dd>
                </div>
                <div>
                  <dt>Included</dt>
                  <dd>Daily breakfast</dd>
                </div>
                <div>
                  <dt>Room choice</dt>
                  <dd>All rooms & suites</dd>
                </div>
              </dl>
              <More to={"/booking?nights=" + o.nights}>
                Plan {o.nights} nights
              </More>
            </div>
          </article>
        ))}
      </section>
      <div className="wrap offerNotes">
        <h3>A few details</h3>
        <p>
          Offers use illustrative room rates. The best eligible discount
          applies, and offers cannot be combined. Confirm availability and final
          pricing with the hotel.
        </p>
        <More to="/cancellation-policy">Cancellation information</More>
      </div>
    </main>
  );
}
