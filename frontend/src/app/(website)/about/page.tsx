export const metadata = { title: "About" };
import { More, Photo, Spread } from "@/components/Editorial";
export default function About() {
  return (
    <main className="paper">
      <section className="feature roomCover">
        <Photo photo="lounge" name="LOTUS lounge" priority />
        <div className="wrap">
          <p className="kicker">About Lotus</p>
          <h1>
            The Art of <em>Staying.</em>
          </h1>
        </div>
      </section>
      <div className="wrap spreads">
        <Spread
          label="Our house"
          title="Time at the table"
          photo="table"
          text="We like a hotel where breakfast can turn into lunch. At LOTUS the dining room sits at the centre of the day, with a place for an early coffee and room to gather everyone for supper."
        >
          <More to="/amenities">Around the hotel</More>
        </Spread>
        <Spread
          label="Upstairs"
          title="Room to settle in"
          photo="executive"
          text="A reading light on each side of the bed. A chair looking out to the garden. Our favourite parts of a room are the ones you use every day."
        >
          <More to="/rooms">Choose your room</More>
        </Spread>
      </div>
    </main>
  );
}
