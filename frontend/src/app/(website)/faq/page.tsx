export const metadata = { title: "Guest questions" };
import { Intro, More } from "@/components/Editorial";
const topics = [
  [
    "When can I arrive?",
    "Check-in starts at 2 pm. Check-out is by noon. Ask reception about an earlier arrival or luggage storage.",
  ],
  [
    "Is breakfast included?",
    "All five room types include breakfast, served in the dining room from 7 to 10:30 am.",
  ],
  [
    "Which rooms sleep more than two?",
    "The Luxury Suite accommodates three guests and the Presidential Suite accommodates four, with extra bedding on request.",
  ],
  [
    "How do offers work?",
    "Three nights qualify for 10% off. For seven nights or more, the planner applies 15% instead. Offers cannot be combined.",
  ],
  [
    "Does saving my plan book a room?",
    "No. Take your dates and room choice to the hotel to confirm availability, final pricing and cancellation terms.",
  ],
];
export default function Page() {
  return (
    <main className="paper">
      <Intro label="Guest information" title="Guest questions" />
      <section className="wrap topics">
        {topics.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
        <More to="/contact">Contact the hotel</More>
      </section>
    </main>
  );
}
