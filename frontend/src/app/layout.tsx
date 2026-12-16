import type { Metadata } from "next";

import {
  Cormorant_Garamond,
  Manrope,
} from "next/font/google";

import { siteConfig } from "@/constants/siteConfig";

import "./globals.css";
import "../styles/hotel.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],

  weight: [
    "400",
    "500",
    "600",
    "700",
  ],

  style: [
    "normal",
    "italic",
  ],

  variable: "--font-cormorant",

  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],

  variable: "--font-manrope",

  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: siteConfig.title,
    template: "%s | LOTUS",
  },

  description: siteConfig.description,

  applicationName: siteConfig.fullName,

  icons: {
    icon: siteConfig.branding.icon,
  },

  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${cormorant.variable} ${manrope.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}