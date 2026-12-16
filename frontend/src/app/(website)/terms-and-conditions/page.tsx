export const metadata = { title: "Terms of stay" };
import { Intro, More } from "@/components/Editorial";
const topics = [
  [
    "Planning a visit",
    "The rooms, photographs, hours and rates shown here are illustrative. A saved plan does not hold a room. Check the final rate, taxes and services directly with the hotel before making travel arrangements.",
  ],
  [
    "Your reservation",
    "The hotel’s written confirmation sets the conditions for an actual stay, including arrival times, guest limits, payment and cancellation.",
  ],
];
export default function Page() {
  return (
    <main className="paper">
      <Intro label="Guest information" title="Terms of stay" />
      <section className="wrap topics">
        {topics.map(([q, a]) => (
          <section key={q}>
            <h2>{q}</h2>
            <p>{a}</p>
          </section>
        ))}
        <More to="/contact">Contact the hotel</More>
      </section>
    </main>
  );
}
