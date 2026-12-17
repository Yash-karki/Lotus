export const metadata = { title: "The house" };
import { Intro, Photo, More } from "@/components/Editorial";
export default function About() {
  return (
    <main className="paper">
      <Intro label="About LOTUS" title="A house to come back to.">
        A good room, a shared table, and time to enjoy both.
      </Intro>
      <section className="wrap houseStory">
        <div>
          <p className="kicker">Inside the house</p>
          <h2>
            The details
            <br />
            you live with.
          </h2>
          <p>
            A reading light on each side of the bed. A chair beside the window.
            Somewhere to put the book you brought and haven’t opened yet.
          </p>
          <p>
            Our rooms bring together timber, soft upholstery and natural light.
            Choose a garden terrace for mornings outside, or a suite with a
            separate place to sit.
          </p>
          <More to="/rooms">Explore the rooms</More>
          <figure>
            <Photo photo="coffee" name="Coffee served in the lounge" />
            <figcaption>A morning coffee, before anything else.</figcaption>
          </figure>
        </div>
        <div>
          <figure>
            <Photo
              photo="executive"
              name="Timber and carved panels in the Executive Room"
            />
            <figcaption>The Executive Room · Garden terrace</figcaption>
          </figure>
          <h2>
            Downstairs,
            <br />
            the day unfolds.
          </h2>
          <p>
            Breakfast is in the dining room. The garden pool opens early, and
            the lounge has space for a quiet coffee. In the evening, come back
            to the table for supper.
          </p>
          <More to="/amenities">Around the hotel</More>
        </div>
      </section>
      <section className="wrap stayStrip">
        <p className="kicker">Your visit</p>
        <h2>
          Make yourself
          <br />
          at home.
        </h2>
        <div>
          <p>
            Browse the rooms, choose your dates and save a stay plan. For a
            particular room preference or occasion, prepare an enquiry for the
            hotel.
          </p>
          <More to="/contact">Get in touch</More>
        </div>
      </section>
    </main>
  );
}
