import type { Hotel } from "@/types/hotel";

export const hotel: Hotel = {
  name: "LOTUS",

  tagline: "The Art of Staying.",

  description:
    "A destination where timeless elegance meets contemporary comfort.",

  branding: {
    logo: "/branding/lotus-logo.png",
    icon: "/branding/lotus-icon.svg",
  },

  contact: {
    phone: "",
    email: "",
    address: "",
  },

  timings: {
    checkIn: "2:00 PM",
    checkOut: "12:00 PM",
  },

  images: {
    exterior: "/images/hotel/exterior/front.webp",
    entrance: "/images/hotel/entrance/main.webp",
    reception: "/images/hotel/reception/main.webp",
    lobby: "/images/hotel/lobby/main.webp",
  },
};