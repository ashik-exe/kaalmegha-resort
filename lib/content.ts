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
    en: "Sreepur, Gazipur · 41 km from Dhaka",
    bn: "শ্রীপুর, গাজীপুর · ঢাকা থেকে ৪১ কিমি",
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
  checkNote: {
    en: "Check-in 1:00 PM · Check-out 11:00 AM",
    bn: "চেক-ইন দুপুর ১:০০টা · চেক-আউট সকাল ১১:০০টা",
  },
  selectDate: { en: "Select date", bn: "তারিখ বাছুন" },
  noDates: { en: "Add dates", bn: "তারিখ দিন" },
  calendar: { en: "Choose your dates", bn: "তারিখ বেছে নিন" },
  prevMonth: { en: "Previous month", bn: "আগের মাস" },
  nextMonth: { en: "Next month", bn: "পরের মাস" },
  concierge: { en: "Concierge", bn: "কনসিয়ার্জ" },
  fewerGuests: { en: "Fewer guests", bn: "অতিথি কমান" },
  moreGuests: { en: "More guests", bn: "অতিথি বাড়ান" },
  guestNote: {
    en: "Each villa sleeps up to eight. The desk arranges extra beds for larger groups.",
    bn: "প্রতিটি ভিলায় আট জন পর্যন্ত থাকতে পারেন। বড় দলের জন্য ডেস্ক অতিরিক্ত বিছানার ব্যবস্থা করে।",
  },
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
  sendError: {
    en: "We could not send the request. Please call reservations.",
    bn: "অনুরোধ পাঠানো যায়নি। অনুগ্রহ করে রিজার্ভেশনে ফোন করুন।",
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

export const EXPERIENCES = {
  eyebrow: { en: "Experiences", bn: "অভিজ্ঞতা" },
  title: {
    en: "The grounds, from dawn to after dark.",
    bn: "ভোর থেকে রাত—চত্বরের সবকিছু।",
  },
  body: {
    en: "Six things to do within walking distance of the villas. Bicycles, the lake and the forest trails need no booking.",
    bn: "ভিলার হাঁটা-দূরত্বেই ছয়টি আয়োজন। সাইকেল, লেক আর বনের পথের জন্য আগে থেকে কিছু বলতে হয় না।",
  },
  also: {
    en: "Also on the grounds",
    bn: "এছাড়াও রয়েছে",
  },
  alsoItems: {
    en: ["Horse riding", "Fishing on the lake", "Archery range", "Golf putting green"],
    bn: ["ঘোড়সওয়ারি", "লেকে মাছ ধরা", "আর্চারি রেঞ্জ", "গলফ পাটিং গ্রিন"],
  },
  included: { en: "Included with the villa", bn: "ভিলার সঙ্গে অন্তর্ভুক্ত" },
};

export const DINING = {
  eyebrow: { en: "Dining", bn: "খাবার" },
  title: {
    en: "Three menus, three courses, three packages.",
    bn: "তিন মেনু, তিন কোর্স, তিনটি প্যাকেজ।",
  },
  body: {
    en: "Breakfast, lunch and dinner are set per package. Menus move with the season — tell the desk about allergies when you book.",
    bn: "প্রতিটি প্যাকেজে সকাল, দুপুর ও রাতের খাবার নির্ধারিত। ঋতু অনুযায়ী মেনু বদলায়—বুকিংয়ের সময় অ্যালার্জির কথা জানিয়ে দিন।",
  },
  package: { en: "Package", bn: "প্যাকেজ" },
  cuisines: { en: "Cuisines", bn: "মেনু" },
  courses: { en: "Courses", bn: "কোর্স" },
  priceNote: {
    en: "Package pricing basis is confirmed by the reservations desk at booking.",
    bn: "প্যাকেজের মূল্যের ভিত্তি বুকিংয়ের সময় রিজার্ভেশন ডেস্ক নিশ্চিত করে।",
  },
  openMenu: { en: "View the menu", bn: "মেনু দেখুন" },
  closeMenu: { en: "Hide the menu", bn: "মেনু লুকান" },
  breakfast: { en: "Breakfast", bn: "সকাল" },
  lunch: { en: "Lunch", bn: "দুপুর" },
  dinner: { en: "Dinner", bn: "রাত" },
  book: { en: "Add dining when you book", bn: "বুকিংয়ের সময় খাবার যোগ করুন" },
};

export const LOCATION = {
  eyebrow: { en: "Location", bn: "অবস্থান" },
  title: { en: "Talepabad, Gazipur.", bn: "তালেবাবাদ, গাজীপুর।" },
  body: {
    en: "Forty-one kilometres north of Dhaka airport. The resort sits at Talepabad; reservations and corporate bookings are handled from Gulshan.",
    bn: "ঢাকা বিমানবন্দর থেকে একচল্লিশ কিলোমিটার উত্তরে। রিসোর্ট তালেবাবাদে; রিজার্ভেশন ও কর্পোরেট বুকিং গুলশান থেকে।",
  },
  resortOffice: { en: "Resort", bn: "রিসোর্ট" },
  headOffice: { en: "Dhaka office", bn: "ঢাকা অফিস" },
  reservations: { en: "Reservations", bn: "রিজার্ভেশন" },
  directions: { en: "Open in Maps", bn: "ম্যাপে দেখুন" },
  email: { en: "Email", bn: "ইমেইল" },
  hours: {
    en: "Check-in 1:00 PM · Check-out 11:00 AM",
    bn: "চেক-ইন দুপুর ১:০০টা · চেক-আউট সকাল ১১:০০টা",
  },
  mapTitle: { en: "Map of Kaalmegha Country Club & Resort", bn: "কালমেঘা কান্ট্রি ক্লাব অ্যান্ড রিসোর্টের ম্যাপ" },
};

export const FOOTER = {
  tagline: {
    en: "Eleven villas in a sal forest, north of Dhaka.",
    bn: "ঢাকার উত্তরে শালবনের ভেতরে এগারোটি ভিলা।",
  },
  stay: { en: "Stay", bn: "থাকুন" },
  visit: { en: "Visit", bn: "ঠিকানা" },
  contact: { en: "Contact", bn: "যোগাযোগ" },
  allVillas: { en: "All eleven villas", bn: "সব এগারোটি ভিলা" },
  book: { en: "Reserve a villa", bn: "ভিলা রিজার্ভ করুন" },
  theForest: { en: "The forest", bn: "প্রকৃতি" },
  dining: { en: "Dining", bn: "খাবার" },
  goodToKnow: { en: "Good to know", bn: "জেনে রাখুন" },
  lateCheckout: {
    en: "Late checkout BDT 5,000 per hour",
    bn: "দেরিতে চেক-আউট ঘণ্টাপ্রতি ৫,০০০ টাকা",
  },
  capacityNote: {
    en: "4-bedroom villas sleep 8, up to 12 · 3-bedroom sleep 6, up to 9",
    bn: "৪ বেডরুমে ৮ জন, সর্বোচ্চ ১২ · ৩ বেডরুমে ৬ জন, সর্বোচ্চ ৯",
  },
  ratesNote: {
    en: "Rates are per villa per night and exclude 10% service charge and 15% VAT on rent.",
    bn: "ভাড়া প্রতি ভিলা প্রতি রাতের; ১০% সার্ভিস চার্জ ও ভাড়ার ওপর ১৫% ভ্যাট আলাদা।",
  },
  rights: {
    en: "Kaalmegha Country Club & Resort. All rights reserved.",
    bn: "কালমেঘা কান্ট্রি ক্লাব অ্যান্ড রিসোর্ট। সর্বস্বত্ব সংরক্ষিত।",
  },
};
