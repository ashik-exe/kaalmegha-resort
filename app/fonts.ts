import { Newsreader, Instrument_Sans, Noto_Serif_Bengali, Anek_Bangla } from "next/font/google";

/** Editorial serif for English display type. */
export const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display-en",
  display: "swap",
});

/** Crisp grotesque for English UI and body copy. */
export const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans-en",
  display: "swap",
});

/** Bengali display serif — drawn for the Bengali script, not a Latin fallback. */
export const notoSerifBengali = Noto_Serif_Bengali({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600"],
  variable: "--font-display-bn",
  display: "swap",
});

/** Bengali UI sans with enough weight range for small labels. */
export const anekBangla = Anek_Bangla({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans-bn",
  display: "swap",
});
