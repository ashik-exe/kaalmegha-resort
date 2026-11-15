"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Phone } from "lucide-react";
import { cn } from "@/lib/cn";
import { BOOKING, bnDigits, formatBdt, pick, prettyVillaName } from "@/lib/content";
import { useUi } from "@/components/site/Providers";
import { RESORT_CONTACT, VILLAS_DATA } from "@/lib/resort";
import { VILLA_BN } from "@/lib/villa-copy";

const today = () => new Date().toISOString().slice(0, 10);

export function BookingFlow() {
  const { locale } = useUi();
  const [villaId, setVillaId] = useState(VILLAS_DATA[0].id);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("4");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [requests, setRequests] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [reference, setReference] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requested = params.get("villa");
    if (requested && VILLAS_DATA.some((villa) => villa.id === requested)) {
      setVillaId(requested);
    }
    const start = params.get("checkin");
    const end = params.get("checkout");
    const count = params.get("guests");
    if (start) setCheckIn(start);
    if (end) setCheckOut(end);
    if (count && /^\d+$/.test(count)) setGuests(String(Math.min(12, Math.max(1, Number(count)))));
  }, []);

  const villa = useMemo(
    () => VILLAS_DATA.find((candidate) => candidate.id === villaId) ?? VILLAS_DATA[0],
    [villaId],
  );

  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 0;
    const start = new Date(`${checkIn}T00:00:00`).getTime();
    const end = new Date(`${checkOut}T00:00:00`).getTime();
    if (Number.isNaN(start) || Number.isNaN(end) || end <= start) return 0;
    return Math.round((end - start) / 86_400_000);
  }, [checkIn, checkOut]);

  const rent = villa.pricePerNight * nights;
  const service = Math.round(rent * 0.1);
  const vat = Math.round(rent * 0.15);
  const total = rent + service + vat;
  const deposit = Math.round(total * 0.5);

  const label = (value: string | number) =>
    locale === "bn" ? bnDigits(value) : String(value);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (nights < 1) {
      setError(pick(BOOKING.invalid, locale));
      return;
    }
    setError(null);
    setSending(true);
    try {
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          villaId,
          checkIn,
          checkOut,
          guests: Number(guests),
          name,
          phone,
          email,
          requests,
        }),
      });
      const data = (await response.json()) as {
        ok: boolean;
        error?: string;
        booking?: { reference: string };
      };
      if (!response.ok || !data.ok || !data.booking) {
        setError(data.error ?? pick(BOOKING.sendError, locale));
        setSending(false);
        return;
      }
      setReference(data.booking.reference);
      setSending(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setError(pick(BOOKING.sendError, locale));
      setSending(false);
    }
  };

  if (reference) {
    const remaining = total - deposit;
    return (
      <div className="mx-auto max-w-shell px-5 py-20 md:px-8 md:py-28 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-20">
          <div>
            <p className="flex h-12 w-12 items-center justify-center rounded-full bg-forest text-onforest">
              <Check className="h-5 w-5" strokeWidth={1.8} />
            </p>
            <h1 className="display-lg mt-6">{pick(BOOKING.successTitle, locale)}</h1>
            <p className="lede mt-4 max-w-[42ch] text-soft">
              {pick(BOOKING.successBody, locale)}{" "}
              <strong className="num font-medium text-ink">{reference}</strong>.
            </p>
            <p className="lede mt-4 max-w-[42ch] text-soft">
              {locale === "bn"
                ? "অগ্রিম জমা দিলে বুকিং নিশ্চিত হবে; বাকি টাকা চেক-ইনের সময়।"
                : "The advance confirms the booking; the balance is payable at check-in."}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link href="/" className="btn btn-primary">
                {pick(BOOKING.back, locale)}
                <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
              </Link>
              <button
                type="button"
                onClick={() => setReference(null)}
                className="link-quiet self-center"
              >
                {pick(BOOKING.another, locale)}
              </button>
            </div>

            <a
              href={`tel:+88${RESORT_CONTACT.primaryPhone}`}
              className="link-quiet mt-8 text-[0.875rem] text-soft hover:text-ink"
            >
              <Phone className="h-3.5 w-3.5" strokeWidth={1.6} />
              {pick(BOOKING.hotline, locale)} · {label(RESORT_CONTACT.primaryPhone)}
            </a>
          </div>

          <aside className="border border-rule bg-forest p-6 text-onforest md:p-8">
            <div className="flex items-baseline justify-between gap-3 border-b border-onforest/15 pb-4">
              <span className="eyebrow opacity-60">{pick(BOOKING.summary, locale)}</span>
              <span className="num text-sm text-[#e5d3ae]">{reference}</span>
            </div>

            <dl className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="opacity-80">{pick(BOOKING.villa, locale)}</dt>
                <dd>{prettyVillaName(villa.name)}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="opacity-80">{pick(BOOKING.checkIn, locale)}</dt>
                <dd className="num">{label(checkIn)}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="opacity-80">{pick(BOOKING.checkOut, locale)}</dt>
                <dd className="num">{label(checkOut)}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="opacity-80">{pick(BOOKING.nights, locale)}</dt>
                <dd className="num">{label(nights)}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="opacity-80">{pick(BOOKING.guests, locale)}</dt>
                <dd className="num">{label(guests)}</dd>
              </div>
            </dl>

            <dl className="mt-5 space-y-2.5 border-t border-onforest/15 pt-4 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="opacity-80">{pick(BOOKING.total, locale)}</dt>
                <dd className="num">{formatBdt(total, locale)}</dd>
              </div>
              <div className="flex justify-between gap-4 text-[#e5d3ae]">
                <dt>{pick(BOOKING.deposit, locale)}</dt>
                <dd className="num">{formatBdt(deposit, locale)}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="opacity-80">
                  {locale === "bn" ? "চেক-ইনে বাকি" : "Balance at check-in"}
                </dt>
                <dd className="num">{formatBdt(remaining, locale)}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-shell px-5 py-16 md:px-8 md:py-24 lg:px-10">
      <div className="max-w-[46ch]">
        <Link
          href="/"
          className="link-quiet text-[0.8125rem] text-soft hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.6} />
          {pick(BOOKING.back, locale)}
        </Link>
        <p className="eyebrow mt-8 flex items-center gap-3 text-soft">
          <span aria-hidden="true" className="h-px w-7 bg-current opacity-50" />
          {pick(BOOKING.eyebrow, locale)}
        </p>
        <h1 className="display-lg mt-4">{pick(BOOKING.title, locale)}</h1>
        <p className="lede mt-4 text-soft">{pick(BOOKING.body, locale)}</p>
      </div>

      <form onSubmit={submit} className="mt-12 grid gap-12 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16">
        <div>
          <div className="grid gap-8 sm:grid-cols-2">
            <label className="sm:col-span-2">
              <span className="meta text-soft">{pick(BOOKING.villa, locale)}</span>
              <select
                value={villaId}
                onChange={(event) => setVillaId(event.target.value)}
                className="mt-2 w-full border-b border-rule bg-transparent py-2.5 text-[1rem] text-ink focus:border-ink focus:outline-none"
              >
                {VILLAS_DATA.map((option) => (
                  <option key={option.id} value={option.id}>
                    {prettyVillaName(option.name)} — {formatBdt(option.pricePerNight, locale)}
                  </option>
                ))}
              </select>
            </label>

            <label>
              <span className="meta text-soft">{pick(BOOKING.checkIn, locale)}</span>
              <input
                type="date"
                required
                min={today()}
                value={checkIn}
                onChange={(event) => setCheckIn(event.target.value)}
                className="num mt-2 w-full border-b border-rule bg-transparent py-2.5 text-[1rem] text-ink focus:border-ink focus:outline-none"
              />
            </label>

            <label>
              <span className="meta text-soft">{pick(BOOKING.checkOut, locale)}</span>
              <input
                type="date"
                required
                min={checkIn || today()}
                value={checkOut}
                onChange={(event) => setCheckOut(event.target.value)}
                className="num mt-2 w-full border-b border-rule bg-transparent py-2.5 text-[1rem] text-ink focus:border-ink focus:outline-none"
              />
            </label>

            <label>
              <span className="meta text-soft">{pick(BOOKING.guests, locale)}</span>
              <select
                value={guests}
                onChange={(event) => setGuests(event.target.value)}
                className="num mt-2 w-full border-b border-rule bg-transparent py-2.5 text-[1rem] text-ink focus:border-ink focus:outline-none"
              >
                {Array.from({ length: 12 }, (_, index) => index + 1).map((count) => (
                  <option key={count} value={count}>
                    {label(count)}
                  </option>
                ))}
              </select>
            </label>

            <div className="hidden sm:block" />

            <label>
              <span className="meta text-soft">{pick(BOOKING.name, locale)}</span>
              <input
                type="text"
                required
                autoComplete="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="mt-2 w-full border-b border-rule bg-transparent py-2.5 text-[1rem] text-ink focus:border-ink focus:outline-none"
              />
            </label>

            <label>
              <span className="meta text-soft">{pick(BOOKING.phone, locale)}</span>
              <input
                type="tel"
                required
                autoComplete="tel"
                inputMode="tel"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                className="num mt-2 w-full border-b border-rule bg-transparent py-2.5 text-[1rem] text-ink focus:border-ink focus:outline-none"
              />
            </label>

            <label className="sm:col-span-2">
              <span className="meta text-soft">{pick(BOOKING.email, locale)}</span>
              <input
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="mt-2 w-full border-b border-rule bg-transparent py-2.5 text-[1rem] text-ink focus:border-ink focus:outline-none"
              />
            </label>

            <label className="sm:col-span-2">
              <span className="meta text-soft">{pick(BOOKING.requests, locale)}</span>
              <textarea
                rows={3}
                value={requests}
                onChange={(event) => setRequests(event.target.value)}
                className="mt-2 w-full resize-y border-b border-rule bg-transparent py-2.5 text-[1rem] text-ink focus:border-ink focus:outline-none"
              />
            </label>
          </div>

          <p className="caption mt-8 max-w-[52ch] text-faint">
            {pick(BOOKING.guestNote, locale)}
          </p>

          {error && (
            <p role="alert" className="mt-4 text-sm text-clay">
              {error}
            </p>
          )}
        </div>

        <aside className="h-fit border border-rule bg-forest p-6 text-onforest lg:sticky lg:top-24">
          <h2 className="eyebrow opacity-60">{pick(BOOKING.summary, locale)}</h2>
          <p className="display-md mt-3 !text-[1.6rem] text-onforest">{prettyVillaName(villa.name)}</p>
          <p className="caption mt-1 opacity-60">
            {(locale === "bn" && VILLA_BN[villa.id]?.size) || villa.size} ·{" "}
            {(locale === "bn" && VILLA_BN[villa.id]?.capacity) || villa.capacity}
          </p>

          <dl className="mt-6 space-y-2.5 border-t border-onforest/15 pt-5 text-sm">
            <div className="flex justify-between gap-3">
              <dt className="opacity-75">{pick(BOOKING.nights, locale)}</dt>
              <dd className="num">{label(nights)}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="opacity-75">{pick(BOOKING.rent, locale)}</dt>
              <dd className="num">{formatBdt(rent, locale)}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="opacity-75">{pick(BOOKING.service, locale)}</dt>
              <dd className="num">{formatBdt(service, locale)}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="opacity-75">{pick(BOOKING.vat, locale)}</dt>
              <dd className="num">{formatBdt(vat, locale)}</dd>
            </div>
            <div className="mt-2 flex justify-between gap-3 border-t border-onforest/15 pt-3 text-base">
              <dt>{pick(BOOKING.total, locale)}</dt>
              <dd className="num">{formatBdt(total, locale)}</dd>
            </div>
            <div className="flex justify-between gap-3 text-sm text-[#e5d3ae]">
              <dt>{pick(BOOKING.deposit, locale)}</dt>
              <dd className="num">{formatBdt(deposit, locale)}</dd>
            </div>
          </dl>

          <button
            type="submit"
            disabled={sending}
            aria-busy={sending}
            className={cn("btn btn-linen mt-6 w-full", (nights < 1 || sending) && "opacity-70")}
          >
            {sending ? pick(BOOKING.sending, locale) : pick(BOOKING.submit, locale)}
            <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
          </button>

          <a
            href={`tel:+88${RESORT_CONTACT.primaryPhone}`}
            className="mt-5 flex items-center justify-center gap-2 text-[0.8125rem] opacity-70 transition-opacity hover:opacity-100"
          >
            <Phone className="h-3.5 w-3.5" strokeWidth={1.6} />
            {pick(BOOKING.hotline, locale)} · {label(RESORT_CONTACT.primaryPhone)}
          </a>
        </aside>
      </form>
    </div>
  );
}
