export interface Hotel {
  name: string;
  tagline: string;
  description: string;

  branding: {
    logo: string;
    icon: string;
  };

  contact: {
    phone: string;
    email: string;
    address: string;
  };

  timings: {
    checkIn: string;
    checkOut: string;
  };

  images: {
    exterior: string;
    entrance: string;
    reception: string;
    lobby: string;
  };
}

export interface NavigationItem {
  label: string;
  href: string;
}