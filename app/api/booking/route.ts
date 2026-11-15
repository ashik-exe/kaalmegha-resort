import { NextResponse } from "next/server";
import { RESORT_CONTACT, VILLAS_DATA } from "@/lib/resort";

type BookingPayload = {
  villaId?: unknown;
  checkIn?: unknown;
  checkOut?: unknown;
  guests?: unknown;
  name?: unknown;
  phone?: unknown;
  email?: unknown;
  requests?: unknown;
};

const DATE = /^\d{4}-\d{2}-\d{2}$/;
const PHONE = /^[+()\d][\d\s\-()]{6,19}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const asString = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

const nightsBetween = (start: string, end: string) =>
  Math.round((Date.parse(`${end}T00:00:00Z`) - Date.parse(`${start}T00:00:00Z`)) / 86_400_000);

/** Small in-memory guard so a demo cannot be hammered. */
const recent = new Map<string, number[]>();
const limited = (key: string) => {
  const now = Date.now();
  const hits = (recent.get(key) ?? []).filter((time) => now - time < 60 * 60 * 1000);
  hits.push(now);
  recent.set(key, hits);
  return hits.length > 8;
};

function reference() {
  const now = new Date();
  const stamp = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(
    now.getDate(),
  ).padStart(2, "0")}`;
  const suffix = String(Math.floor(1000 + Math.random() * 9000));
  return `KM-${stamp}-${suffix}`;
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "local";

  if (limited(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please call reservations instead." },
      { status: 429 },
    );
  }

  let body: BookingPayload;
  try {
    body = (await request.json()) as BookingPayload;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON body." }, { status: 400 });
  }

  const villa = VILLAS_DATA.find((candidate) => candidate.id === body.villaId);
  const checkIn = asString(body.checkIn, 10);
  const checkOut = asString(body.checkOut, 10);
  const name = asString(body.name, 80);
  const phone = asString(body.phone, 24);
  const email = asString(body.email, 120);
  const requests = asString(body.requests, 600);
  const guests = Number(body.guests);

  if (!villa) return NextResponse.json({ ok: false, error: "Unknown villa." }, { status: 400 });
  if (!DATE.test(checkIn) || !DATE.test(checkOut)) {
    return NextResponse.json({ ok: false, error: "Dates must be YYYY-MM-DD." }, { status: 400 });
  }
  if (Number.isNaN(Date.parse(checkIn)) || Number.isNaN(Date.parse(checkOut))) {
    return NextResponse.json({ ok: false, error: "Invalid date." }, { status: 400 });
  }

  const nights = nightsBetween(checkIn, checkOut);
  if (nights < 1) {
    return NextResponse.json(
      { ok: false, error: "Check-out must be after check-in." },
      { status: 400 },
    );
  }
  if (nights > 30) {
    return NextResponse.json(
      { ok: false, error: "For stays over 30 nights please call reservations." },
      { status: 400 },
    );
  }
  if (!Number.isInteger(guests) || guests < 1 || guests > 12) {
    return NextResponse.json({ ok: false, error: "Guests must be 1-12." }, { status: 400 });
  }
  if (name.length < 2) {
    return NextResponse.json({ ok: false, error: "A name is required." }, { status: 400 });
  }
  if (!PHONE.test(phone)) {
    return NextResponse.json({ ok: false, error: "A valid phone number is required." }, { status: 400 });
  }
  if (email && !EMAIL.test(email)) {
    return NextResponse.json({ ok: false, error: "That email looks invalid." }, { status: 400 });
  }

  // Prices are always recomputed here, never taken from the client.
  const rent = villa.pricePerNight * nights;
  const service = Math.round(rent * 0.1);
  const vat = Math.round(rent * 0.15);
  const total = rent + service + vat;
  const deposit = Math.round(total * 0.5);
  const ref = reference();

  const summary = {
    reference: ref,
    villa: villa.name,
    checkIn,
    checkOut,
    nights,
    guests,
    rent,
    service,
    vat,
    total,
    deposit,
    balance: total - deposit,
  };

  const apiKey = process.env.RESEND_API_KEY;
  if (apiKey) {
    const to = process.env.BOOKING_TO_EMAIL ?? RESORT_CONTACT.email;
    const from = process.env.BOOKING_FROM_EMAIL ?? "Kaalmegha <onboarding@resend.dev>";
    const lines = [
      `Reference: ${ref}`,
      `Villa: ${villa.name}`,
      `Dates: ${checkIn} to ${checkOut} (${nights} nights)`,
      `Guests: ${guests}`,
      `Guest: ${name} · ${phone}${email ? ` · ${email}` : ""}`,
      `Requests: ${requests || "—"}`,
      `Total: BDT ${total.toLocaleString("en-US")}`,
      `Advance (50%): BDT ${deposit.toLocaleString("en-US")}`,
      `Balance at check-in: BDT ${(total - deposit).toLocaleString("en-US")}`,
    ];

    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: [to],
          reply_to: email || undefined,
          subject: `Booking request ${ref} — ${villa.name}`,
          text: lines.join("\n"),
        }),
      });

      if (!response.ok) {
        const detail = await response.text();
        console.error("Resend rejected the booking email:", response.status, detail.slice(0, 300));
        return NextResponse.json(
          { ok: false, error: "We could not send the request. Please call reservations." },
          { status: 502 },
        );
      }
    } catch (error) {
      console.error("Resend request failed:", error);
      return NextResponse.json(
        { ok: false, error: "We could not send the request. Please call reservations." },
        { status: 502 },
      );
    }
  }

  return NextResponse.json({
    ok: true,
    delivery: apiKey ? "email" : "simulated",
    booking: summary,
  });
}

export async function GET() {
  return NextResponse.json({ ok: false, error: "Use POST." }, { status: 405 });
}
