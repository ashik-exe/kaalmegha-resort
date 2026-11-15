import type { Metadata, Viewport } from "next";
import "./globals.css";
import { anekBangla, instrumentSans, newsreader, notoSerifBengali } from "./fonts";
import { Providers } from "@/components/site/Providers";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.kaalmegha.com"),
  title: {
    default: "Kaalmegha Country Club & Resort — Eleven villas in a sal forest",
    template: "%s · Kaalmegha",
  },
  description:
    "Four-bedroom villas, a 24-hour open-air jacuzzi and a private lake among the sal trees of Talepabad, Gazipur. Rates from BDT 22,450.",
  applicationName: "Kaalmegha Country Club & Resort",
  icons: { icon: "/assets/logo/favicon.png" },
  openGraph: {
    title: "Kaalmegha Country Club & Resort",
    description:
      "Eleven private villas, a 24-hour open-air jacuzzi and a private lake, set among the sal trees north of Dhaka.",
    images: [{ url: "/media/hero-forest.jpg", width: 1600, height: 900 }],
    type: "website",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f2eee5" },
    { media: "(prefers-color-scheme: dark)", color: "#101613" },
  ],
  width: "device-width",
  initialScale: 1,
};

const themeScript = `(function(){try{var l=new URLSearchParams(location.search).get('lang');var s=localStorage.getItem('km-locale');var v=(l==='en'||l==='bn')?l:((s==='en'||s==='bn')?s:'en');document.documentElement.lang=v;if(l==='en'||l==='bn'){localStorage.setItem('km-locale',v);}var t=localStorage.getItem('km-theme');if(t==='dark'){document.documentElement.dataset.theme='dark';}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${newsreader.variable} ${instrumentSans.variable} ${notoSerifBengali.variable} ${anekBangla.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link
          rel="preload"
          as="image"
          href="/media/hero-forest-1600.webp"
          media="(min-width: 768px)"
          type="image/webp"
          fetchPriority="high"
        />
        <link
          rel="preload"
          as="image"
          href="/media/hero-forest-portrait-800.webp"
          media="(max-width: 767px)"
          type="image/webp"
          fetchPriority="high"
        />
      </head>
      <body className="font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:text-paper"
        >
          Skip to content
        </a>
        <Providers>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
