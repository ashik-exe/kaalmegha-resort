import localFont from "next/font/local";

/**
 * Self-hosted variable fonts. Subset to Latin (English) and Bengali as
 * needed, so builds never touch the network and CI is deterministic.
 */
export const newsreader = localFont({
  src: [
    { path: "../public/fonts/newsreader.woff2", weight: "300 600", style: "normal" },
    { path: "../public/fonts/newsreader-italic.woff2", weight: "300 600", style: "italic" },
  ],
  variable: "--font-display-en",
  display: "swap",
  fallback: ["Georgia", "Times New Roman", "serif"],
  adjustFontFallback: "Times New Roman",
});

export const instrumentSans = localFont({
  src: [
    { path: "../public/fonts/instrument-sans.woff2", weight: "400 600", style: "normal" },
  ],
  variable: "--font-sans-en",
  display: "swap",
  fallback: ["system-ui", "Segoe UI", "Arial", "sans-serif"],
});

/** Bengali display serif — drawn for the Bengali script, not a Latin fallback. */
export const notoSerifBengali = localFont({
  src: [
    { path: "../public/fonts/noto-serif-bengali.woff2", weight: "400 600", style: "normal" },
  ],
  variable: "--font-display-bn",
  display: "swap",
  preload: false,
});

/** Bengali UI sans with enough weight range for small labels. */
export const anekBangla = localFont({
  src: [
    { path: "../public/fonts/anek-bangla.woff2", weight: "400 600", style: "normal" },
  ],
  variable: "--font-sans-bn",
  display: "swap",
  preload: false,
});
