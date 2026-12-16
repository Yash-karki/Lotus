export const metadata = { title: "Amenities" };
import { amenities } from "@/data/stay";
import { Intro, Spread, More } from "@/components/Editorial";
export default function Amenities() {
  return (
    <main className="paper">
      <Intro label="Life at Lotus" title="At the hotel" />
      <div className="wrap spreads">
        {amenities.map((a, i) => (
          <Spread
            key={a.photo}
            photo={a.photo}
            label={a.hours}
            title={a.name}
            text={a.text}
            priority={!i}
          />
        ))}
        <More to="/contact">Ask about a service</More>
      </div>
    </main>
  );
}
