export const metadata = { title: "At the hotel" };
import { Intro, Photo, More } from "@/components/Editorial";
import { amenities } from "@/data/stay";
export default function Amenities() {
  return (
    <main className="paper">
      <Intro label="Life at LOTUS" title="A day at the house.">
        An early swim. Coffee with the papers. An evening around the table.
      </Intro>
      <section className="wrap amenitiesLead">
        <Photo photo="pool" name="The garden pool" priority />
        <div>
          <p className="kicker">Out in the garden</p>
          <h2>
            Before the day
            <br />
            begins.
          </h2>
          <p>{amenities[0].text}</p>
          <span className="hours">Pool hours / {amenities[0].hours}</span>
        </div>
      </section>
      <section className="wrap amenitiesLedger">
        {amenities.slice(1).map((a, i) => (
          <article key={a.photo}>
            <div className="caption">
              <span>0{i + 2} / At the hotel</span>
              <span>{a.hours}</span>
            </div>
            <Photo photo={a.photo} name={a.name} />
            <h2>{a.name}</h2>
            <p>{a.text}</p>
          </article>
        ))}
      </section>
      <section className="wrap stayStrip">
        <p className="kicker">Before you arrive</p>
        <h2>
          A table for two?
          <br />
          Time at the spa?
        </h2>
        <div>
          <p>
            Include your preferences in an enquiry. The hotel can confirm times
            and any additional charges.
          </p>
          <More to="/contact">Arrange your visit</More>
        </div>
      </section>
    </main>
  );
}
