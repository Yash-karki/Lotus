import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { photoUrl, price, type Room } from "@/data/stay";
export function Photo({
  photo,
  name,
  priority = false,
}: {
  photo: string;
  name: string;
  priority?: boolean;
}) {
  return (
    <span className="photo">
      <Image
        fill
        unoptimized
        loading={priority ? "eager" : "lazy"}
        src={photoUrl(photo)}
        alt={name}
      />
    </span>
  );
}
export function More({
  to,
  children,
}: {
  to: string;
  children: React.ReactNode;
}) {
  return (
    <Link className="more" href={to}>
      {children} <ArrowUpRight size={17} strokeWidth={1.4} />
    </Link>
  );
}
export function Intro({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="intro wrap">
      <p className="kicker">{label}</p>
      <h1>{title}</h1>
      {children && <p>{children}</p>}
    </div>
  );
}
export function Spread({
  photo,
  title,
  label,
  text,
  children,
  priority,
}: {
  photo: string;
  title: string;
  label: string;
  text: string;
  children?: React.ReactNode;
  priority?: boolean;
}) {
  return (
    <section className="spread">
      <Photo photo={photo} name={title} priority={priority} />
      <div>
        <p className="kicker">{label}</p>
        <h2>{title}</h2>
        <p>{text}</p>
        {children}
      </div>
    </section>
  );
}
export function RoomSpread({
  room,
  priority,
}: {
  room: Room;
  priority?: boolean;
}) {
  return (
    <Spread
      priority={priority}
      photo={room.photo}
      label={room.area + " m²   ·   Up to " + room.guests + " guests"}
      title={room.name}
      text={room.text}
    >
      <p className="rate">From {price(room.rate)} per night</p>
      <More to={"/rooms/" + room.slug}>View room</More>
    </Spread>
  );
}
