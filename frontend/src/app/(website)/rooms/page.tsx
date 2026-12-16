export const metadata = { title: "Rooms & Suites" };
import { Intro, RoomSpread } from "@/components/Editorial";
import { rooms } from "@/data/stay";
export default function Rooms() {
  return (
    <main className="paper">
      <Intro label="Stay at Lotus" title="Rooms & Suites">
        Five rooms and suites, each with breakfast included. Sample rates are
        for one night.
      </Intro>
      <div className="wrap spreads">
        {rooms.map((room, i) => (
          <RoomSpread key={room.slug} room={room} priority={!i} />
        ))}
      </div>
    </main>
  );
}
