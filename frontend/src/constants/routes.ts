export const ROUTES = {
  HOME: "/",

  ROOMS: "/rooms",
  ROOM_DETAILS: (slug: string) => `/rooms/${slug}`,

  AMENITIES: "/amenities",
  GALLERY: "/gallery",
  OFFERS: "/offers",
  ABOUT: "/about",

  BOOKING: "/booking",
  SELECT_ROOM: "/booking/select-room",
  GUEST_DETAILS: "/booking/guest-details",
  BOOKING_REVIEW: "/booking/review",
  BOOKING_CONFIRMATION: "/booking/confirmation",

  CONTACT: "/contact",
  FAQ: "/faq",

  PRIVACY_POLICY: "/privacy-policy",
  TERMS: "/terms-and-conditions",
  CANCELLATION_POLICY: "/cancellation-policy",
} as const;