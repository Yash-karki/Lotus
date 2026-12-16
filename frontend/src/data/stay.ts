// Illustrative inventory and rates. Replace with approved property data before launch.
export const rooms = [
  {
    slug: "deluxe",
    name: "Deluxe Room",
    photo: "deluxe",
    area: 32,
    guests: 2,
    rate: 8500,
    text: "A deep headboard, warm oak and bedside reading lights. A quiet room for two, with just enough space to unpack for the weekend.",
    extra: "Rain shower",
  },
  {
    slug: "premium",
    name: "Premium Room",
    photo: "premium",
    area: 40,
    guests: 2,
    rate: 10500,
    text: "Draw the curtains for a slow morning. A writing desk by the window doubles as a spot for breakfast and the papers.",
    extra: "Window desk",
  },
  {
    slug: "executive",
    name: "Executive Room",
    photo: "executive",
    area: 48,
    guests: 2,
    rate: 13500,
    text: "A timber ceiling and hand-carved panels frame the bed. Glass doors open onto a pocket of green, just right for morning coffee.",
    extra: "Garden terrace",
  },
  {
    slug: "luxury-suite",
    name: "Luxury Suite",
    photo: "luxury",
    area: 68,
    guests: 3,
    rate: 19000,
    text: "A mirrored wall catches the afternoon light. Settle into the velvet sofa with a book or have dinner brought up for two.",
    extra: "Sitting area",
  },
  {
    slug: "presidential-suite",
    name: "Presidential Suite",
    photo: "presidential",
    area: 110,
    guests: 4,
    rate: 32000,
    text: "Our largest suite wraps around a sunlit lounge. The stone bath looks into the bedroom, with a blind for privacy.",
    extra: "Stone bath and lounge",
  },
];
export type Room = (typeof rooms)[number];
export const amenities = [
  {
    name: "Garden pool",
    photo: "pool",
    hours: "7 am – 7 pm",
    text: "Start with a swim before breakfast or take a lounger in the shade. Fresh towels are by the steps.",
  },
  {
    name: "The dining room",
    photo: "restaurant",
    hours: "7 am – 10:30 pm",
    text: "Breakfast runs until 10:30. For dinner, ask for a window table and the kitchen’s seasonal menu.",
  },
  {
    name: "The spa",
    photo: "spa",
    hours: "10 am – 8 pm",
    text: "Choose a warm oil massage or a shorter back and shoulder treatment. Arrange a time with reception before you arrive.",
  },
  {
    name: "Coffee lounge",
    photo: "lounge",
    hours: "8 am – 6 pm",
    text: "There’s a seat by the bar for a quick espresso and a corner table for a long catch-up over tea.",
  },
];
export const offers = [
  {
    name: "A longer weekend",
    photo: "table",
    text: "Stay three nights or more for 10% off every night. Breakfast is included throughout your stay.",
    nights: 3,
    percent: 10,
  },
  {
    name: "A week at LOTUS",
    photo: "coffee",
    text: "Settle in for seven nights or more and save 15% on the room rate. The best eligible rate applies automatically.",
    nights: 7,
    percent: 15,
  },
];
export const photos = [
  ...rooms,
  ...amenities,
  { name: "Dinner service", photo: "table" },
  { name: "Morning coffee", photo: "coffee" },
];
export const photoUrl = (name: string) => "/images/lotus/" + name + ".jpg";
export const price = (amount: number) => "₹" + amount.toLocaleString("en-IN");
export function quote(room: Room, nights: number) {
  const offer = offers.filter((o) => nights >= o.nights).at(-1);
  const base = room.rate * nights;
  const discount = Math.round((base * (offer?.percent ?? 0)) / 100);
  return { offer, base, discount, total: base - discount };
}
