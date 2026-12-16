export const metadata = { title: "Offers" };
import { offers } from "@/data/stay";
import { Intro, Spread, More } from "@/components/Editorial";
export default function Offers() {
  return (
    <main className="paper">
      <Intro label="Stay a little longer" title="Offers">
        Plan your dates to see the savings on our sample rates.
      </Intro>
      <div className="wrap spreads">
        {offers.map((a, i) => (
          <Spread
            key={a.photo}
            photo={a.photo}
            label={a.nights + " nights or more"}
            title={a.name}
            text={a.text}
            priority={!i}
          >
            <More to={"/booking?nights=" + a.nights}>Plan this stay</More>
          </Spread>
        ))}
      </div>
    </main>
  );
}
