import { Manrope, Playfair_Display } from "next/font/google";

/**
 * Manrope untuk seluruh UI (body, navigasi, button, label).
 * Playfair Display italic hanya untuk aksen editorial pada headline.
 * Keduanya memakai `display: swap` untuk menghindari layout shift.
 */
export const bodyFont = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const displayFont = Manrope({
  subsets: ["latin"],
  variable: "--font-display-manrope",
  display: "swap",
});

export const editorialFont = Playfair_Display({
  subsets: ["latin"],
  style: "italic",
  weight: "600",
  variable: "--font-playfair",
  display: "swap",
});
