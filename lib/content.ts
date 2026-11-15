export type Locale = "en" | "bn";

export type Bi = { en: string; bn: string };

export const pick = (value: Bi, locale: Locale) => value[locale];

export const NAV_LINKS: { href: string; label: Bi }[] = [
  { href: "#story", label: { en: "The forest", bn: "প্রকৃতি" } },
  { href: "#villas", label: { en: "Villas", bn: "ভিলা" } },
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

/** Bengali numerals for prices and counts. */
const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
export const bnDigits = (input: string | number) =>
  String(input).replace(/\d/g, (digit) => BN_DIGITS[Number(digit)]);

export const formatBdt = (amount: number, locale: Locale) => {
  const grouped = amount.toLocaleString("en-US");
  return locale === "bn" ? `৳${bnDigits(grouped)}` : `BDT ${grouped}`;
};

export const STORY = {
  eyebrow: { en: "The forest", bn: "প্রকৃতি" },
  title: {
    en: "Twenty-five bighas, kept as a forest.",
    bn: "পঁচিশ বিঘা, অরণ্য হিসেবেই রাখা।",
  },
  body: {
    en: [
      "Kaalmegha sits inside a working sal forest at Talepabad, north of Gazipur. The trees were here first. The eleven villas were set between them rather than on a cleared lawn, so the grounds still hold a lake, a kitchen garden and paths that go quiet after rain.",
      "Forty-one kilometres from Dhaka airport — an hour and a half on a good day. Close enough for a weekend, far enough that the city noise stops before the gate.",
    ],
    bn: [
      "কালমেঘা গাজীপুরের উত্তরে তালেবাবাদে একটি জীবন্ত শালবনের ভেতরে। গাছগুলো আগে থেকেই ছিল। এগারোটি ভিলা সেই গাছের ফাঁকে বসানো—কোনো পরিষ্কার করা লনের ওপরে নয়। তাই আজও এখানে একটি লেক আছে, একটি সবজি-বাগান আছে, আর বৃষ্টির পর নিঃশব্দ হয়ে যাওয়া পথ।",
      "ঢাকা বিমানবন্দর থেকে একচল্লিশ কিলোমিটার—ভালো দিনে দেড় ঘণ্টার পথ। সপ্তাহান্তের জন্য যথেষ্ট কাছে, শহরের শব্দ গেটের আগেই থেমে যাওয়ার মতো দূরে।",
    ],
  },
  stats: {
    en: [
      { value: "11", label: "private villas" },
      { value: "25", label: "bighas of garden" },
      { value: "41 km", label: "from Dhaka airport" },
      { value: "24 h", label: "open-air jacuzzi" },
    ],
    bn: [
      { value: "১১", label: "প্রাইভেট ভিলা" },
      { value: "২৫", label: "বিঘা বাগান" },
      { value: "৪১ কিমি", label: "ঢাকা বিমানবন্দর থেকে" },
      { value: "২৪ ঘণ্টা", label: "ওপেন-এয়ার জ্যাকুজি" },
    ],
  },
  caption: {
    en: "The villa lawn, looking north toward the sal line.",
    bn: "ভিলার লন, উত্তরে শালগাছের সারির দিকে।",
  },
};

export const VILLAS_SECTION = {
  eyebrow: { en: "Stay", bn: "থাকুন" },
  title: {
    en: "Eleven villas, four to twelve guests.",
    bn: "এগারোটি ভিলা, চার থেকে বারো জনের জন্য।",
  },
  body: {
    en: "Each villa is let whole — no shared corridors, no other guests on the lawn. Rates are per villa per night and exclude 10% service charge and 15% VAT on rent.",
    bn: "প্রতিটি ভিলা সম্পূর্ণটাই আপনার—শেয়ার করা করিডোর নেই, লনে অন্য অতিথি নেই। ভাড়া প্রতি ভিলা প্রতি রাতের, এর সঙ্গে ১০% সার্ভিস চার্জ ও ভাড়ার ওপর ১৫% ভ্যাট আলাদা।",
  },
  all: { en: "All villas", bn: "সব ভিলা" },
  sleeps: { en: "Sleeps", bn: "ধারণক্ষমতা" },
  bedrooms: { en: "Bedrooms", bn: "বেডরুম" },
  bathrooms: { en: "Bathrooms", bn: "বাথরুম" },
  perNight: { en: "per villa, per night", bn: "প্রতি ভিলা, প্রতি রাত" },
  select: { en: "Reserve this villa", bn: "এই ভিলাটি বুক করুন" },
  empty: { en: "No villas in this tier.", bn: "এই শ্রেণিতে কোনো ভিলা নেই।" },
};

export const TIER_BN: Record<string, string> = {
  Royal: "রয়্যাল",
  Presidential: "প্রেসিডেন্সিয়াল",
  "Super Luxury": "সুপার লাক্সারি",
  Luxury: "লাক্সারি",
  Deluxe: "ডিলাক্স",
};

export const BOOKING = {
  eyebrow: { en: "Reservations", bn: "রিজার্ভেশন" },
  title: { en: "Reserve a villa", bn: "ভিলা রিজার্ভ করুন" },
  body: {
    en: "Rates are per villa, per night. Check-in 1:00 PM, check-out 11:00 AM. The reservations desk confirms every request by phone.",
    bn: "ভাড়া প্রতি ভিলা প্রতি রাতের। চেক-ইন দুপুর ১:০০টা, চেক-আউট সকাল ১১:০০টা। প্রতিটি অনুরোধ ফোনে নিশ্চিত করে রিজার্ভেশন ডেস্ক।",
  },
  villa: { en: "Villa", bn: "ভিলা" },
  checkIn: { en: "Check in", bn: "চেক-ইন" },
  checkOut: { en: "Check out", bn: "চেক-আউট" },
  guests: { en: "Guests", bn: "অতিথি" },
  name: { en: "Full name", bn: "পুরো নাম" },
  phone: { en: "Phone", bn: "ফোন" },
  email: { en: "Email (optional)", bn: "ইমেইল (ঐচ্ছিক)" },
  requests: { en: "Anything we should prepare?", bn: "কিছু প্রস্তুত করতে হবে?" },
  summary: { en: "Your stay", bn: "আপনার অবস্থান" },
  nights: { en: "Nights", bn: "রাত" },
  rent: { en: "Villa rent", bn: "ভিলা ভাড়া" },
  service: { en: "Service charge (10%)", bn: "সার্ভিস চার্জ (১০%)" },
  vat: { en: "VAT on rent (15%)", bn: "ভাড়ার ওপর ভ্যাট (১৫%)" },
  total: { en: "Total", bn: "সর্বমোট" },
  deposit: { en: "Advance to confirm (50%)", bn: "নিশ্চিত করতে অগ্রিম (৫০%)" },
  submit: { en: "Request reservation", bn: "রিজার্ভেশন অনুরোধ করুন" },
  sending: { en: "Sending…", bn: "পাঠানো হচ্ছে…" },
  successTitle: { en: "Request received.", bn: "অনুরোধ পৌঁছেছে।" },
  successBody: {
    en: "We will call you on the number you gave to confirm dates and payment. Your reference is",
    bn: "তারিখ ও পেমেন্ট নিশ্চিত করতে আপনার দেওয়া নম্বরে ফোন করব। আপনার রেফারেন্স",
  },
  another: { en: "Make another request", bn: "আরেকটি অনুরোধ করুন" },
  back: { en: "Back to the resort", bn: "রিসোর্টে ফিরে যান" },
  hotline: { en: "Or call reservations", bn: "অথবা ফোন করুন" },
  guestNote: {
    en: "Four-bedroom villas take up to 8 guests (max 12). Three-bedroom villas take up to 6 (max 9).",
    bn: "চার বেডরুমের ভিলায় ৮ জন (সর্বোচ্চ ১২), তিন বেডরুমের ভিলায় ৬ জন (সর্বোচ্চ ৯)।",
  },
  invalid: {
    en: "Check-out must be after check-in.",
    bn: "চেক-আউট চেক-ইনের পরে হতে হবে।",
  },
};

/** "LUXURY - 3 (Villa Serenity)" -> "Luxury 3 (Villa Serenity)". */
export const prettyVillaName = (raw: string) =>
  raw
    .replace(/-/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase()
    .replace(/\b\w/g, (character) => character.toUpperCase());
