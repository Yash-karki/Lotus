import HotelExperience from "@/components/animations/HotelExperience";
import RoomBook from "@/components/home/RoomBook";
import { Photo, More } from "@/components/Editorial";
import Link from "next/link";
export default function Home() {
  return (
    <main className="paper">
      <HotelExperience />
      <RoomBook />
      <section className="feature">
        <Photo photo="restaurant" name="The dining room" />
        <div className="wrap">
          <p className="kicker">At the hotel</p>
          <h2>
            From the first coffee
            <br />
            to the <em>last course.</em>
          </h2>
          <More to="/amenities">Dining & amenities</More>
        </div>
      </section>
      <section className="wrap pair">
        <div>
          <Link href="/offers">
            <Photo photo="pool" name="The garden pool" />
          </Link>
          <h2>A longer weekend</h2>
          <More to="/offers">View offers</More>
        </div>
        <div>
          <Link href="/gallery">
            <Photo photo="table" name="Dinner service" />
          </Link>
          <h2>Inside LOTUS</h2>
          <More to="/gallery">Visit the gallery</More>
        </div>
      </section>
    </main>
  );
}
