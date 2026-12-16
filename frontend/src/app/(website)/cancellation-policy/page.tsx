export const metadata = { title: "Cancellations" };
import { Intro, More } from "@/components/Editorial";
const topics = [
  [
    "Saved plans",
    "You can change dates or clear a plan without a fee. A plan does not reserve a room or charge a card.",
  ],
  [
    "Confirmed bookings",
    "If you booked elsewhere, contact the hotel or your booking provider using the details on your confirmation. Check the cancellation deadline and any fees on your individual rate before making changes.",
  ],
];
export default function Page() {
  return (
    <main className="paper">
      <Intro label="Guest information" title="Cancellations" />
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
