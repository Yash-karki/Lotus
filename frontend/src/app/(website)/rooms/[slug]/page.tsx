import { rooms, price } from "@/data/stay";
import { notFound } from "next/navigation";
import { More, Photo } from "@/components/Editorial";
import Link from "next/link";
export function generateStaticParams() {
  return rooms.map(({ slug }) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
async function findRoom({ params }: Props) {
  const { slug } = await params;
  return rooms.find((r) => r.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  return { title: (await findRoom(props)).name };
}
export default async function Room(props: Props) {
  const r = await findRoom(props);
  return (
    <main className="paper">
      <section className="feature roomCover">
        <Photo {...r} priority />
        <div className="wrap">
          <Link className="kicker" href="/rooms">
            All rooms & suites
          </Link>
          <h1>{r.name}</h1>
        </div>
      </section>
      <section className="wrap detail">
        <div>
          <p className="kicker">
            {r.area} m² · Up to {r.guests} guests
          </p>
          <h2>{r.extra}</h2>
          <p>{r.text}</p>
          <p>
            King bed · Breakfast · Wi-Fi · Room service
            {r.guests > 2 ? " · Extra bedding on request" : ""}
          </p>
        </div>
        <div>
          <p>Sample rate per night</p>
          <h2>{price(r.rate)}</h2>
          <More to={"/booking?room=" + r.slug}>Plan a stay</More>
        </div>
      </section>
    </main>
  );
}
