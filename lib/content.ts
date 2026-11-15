export type Locale = "en" | "bn";

export type Bi = { en: string; bn: string };

export const pick = (value: Bi, locale: Locale) => value[locale];

export const NAV_LINKS: { href: string; label: Bi }[] = [
  { href: "#story", label: { en: "The forest", bn: "প্রকৃতি" } },
  { href: "#villas", label: { en: "Villas", bn: "ভিলা" } },
  { href: "#experiences", label: { en: "Experiences", bn: "অভিজ্ঞতা" } },
  { href: "#dining", label: { en: "Dining", bn: "খাবার" } },
  { href: "#location", label: { en: "Location", bn: "অবস্থান" } },
];

export const HEADER = {
  brand: "KAALMEGHA",
  brandSub: { en: "Country Club & Resort", bn: "কান্ট্রি ক্লাব অ্যান্ড রিসোর্ট" },
  book: { en: "Book a stay", bn: "বুকিং করুন" },
  menu: { en: "Menu", bn: "মেনু" },
  close: { en: "Close", bn: "বন্ধ করুন" },
  language: { en: "বাংলা", bn: "English" },
  languageLabel: { en: "Switch to Bengali", bn: "Switch to English" },
  theme: { en: "Switch surface", bn: "থিম বদলান" },
  hotline: { en: "Reservations", bn: "রিজার্ভেশন" },
  menuNote: {
    en: "Talepabad, Kalmegha, Gazipur",
    bn: "তালেবাবাদ, কালমেঘা, গাজীপুর",
  },
};

export const HERO = {
  eyebrow: {
    en: "Country Club & Resort · Sreepur, Gazipur",
    bn: "কান্ট্রি ক্লাব অ্যান্ড রিসোর্ট · শ্রীপুর, গাজীপুর",
  },
  titleLead: { en: "Eleven villas,", bn: "শালবনের আড়ালে" },
  titleTail: { en: "held by a sal forest.", bn: "এগারোটি ভিলা।" },
  body: {
    en: "Four-bedroom villas, a 24-hour open-air jacuzzi and a private lake on twenty-five bighas of gardens, 41 km from Dhaka airport.",
    bn: "চার বেডরুমের ভিলা, ২৪ ঘণ্টা খোলা ওপেন-এয়ার জ্যাকুজি আর ব্যক্তিগত লেক — ঢাকা বিমানবন্দর থেকে ৪১ কিলোমিটার দূরে, ২৫ বিঘার বাগানে।",
  },
  facts: {
    en: ["11 private villas", "25 bighas of gardens", "From BDT 22,450"],
    bn: ["১১টি প্রাইভেট ভিলা", "২৫ বিঘার বাগান", "ভাড়া ৳২২,৪৫০ থেকে"],
  },
  primaryCta: { en: "Book a villa", bn: "ভিলা বুক করুন" },
  secondaryCta: { en: "Explore the villas", bn: "ভিলাগুলো দেখুন" },
  checkIn: { en: "Check in", bn: "চেক-ইন" },
  checkOut: { en: "Check out", bn: "চেক-আউট" },
  guests: { en: "Guests", bn: "অতিথি" },
  submit: { en: "Check availability", bn: "খালি আছে কি দেখুন" },
  guestOptions: {
    en: ["2 guests", "4 guests", "6 guests", "8 guests", "10 guests", "12 guests"],
    bn: ["২ জন", "৪ জন", "৬ জন", "৮ জন", "১০ জন", "১২ জন"],
  },
  imageAlt: {
    en: "A Kaalmegha villa and its lawn under tall sal trees",
    bn: "শালগাছের ছায়ায় কালমেঘার একটি ভিলা ও লন",
  },
  scroll: { en: "Into the forest", bn: "প্রকৃতির ভেতরে" },
  checkNote: { en: "Check-in 1 PM · Check-out 11 AM", bn: "চেক-ইন দুপুর ১টা · চেক-আউট সকাল ১১টা" },
};

export const BOOKING_PARAMS = ["checkin", "checkout", "guests"] as const;
