import { ROUTES } from "@/constants/routes";
import type { NavigationItem } from "@/types/hotel";

export const navigation: NavigationItem[] = [
  {
    label: "Home",
    href: ROUTES.HOME,
  },
  {
    label: "Rooms & Suites",
    href: ROUTES.ROOMS,
  },
  {
    label: "Amenities",
    href: ROUTES.AMENITIES,
  },
  {
    label: "Gallery",
    href: ROUTES.GALLERY,
  },
  {
    label: "Offers",
    href: ROUTES.OFFERS,
  },
  {
    label: "About",
    href: ROUTES.ABOUT,
  },
  {
    label: "Contact",
    href: ROUTES.CONTACT,
  },
];