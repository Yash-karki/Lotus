export const metadata = { title: "Privacy" };
import { Intro, More } from "@/components/Editorial";
const topics = [
  [
    "Your stay plan",
    "This site keeps the dates, room, guest name and requests you save in your browser’s session storage. Clear the plan from the final step to remove those details. Downloaded copies remain on your device.",
  ],
  [
    "Enquiries",
    "Preparing an enquiry creates a draft in the page. Opening your email app passes that draft to your chosen app, where you control the recipient and whether to send it.",
  ],
];
export default function Page() {
  return (
    <main className="paper">
      <Intro label="Guest information" title="Privacy" />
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
