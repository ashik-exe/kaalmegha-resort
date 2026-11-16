"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, CalendarDays, ChevronLeft, ChevronRight, Minus, Plus } from "lucide-react";
import { cn } from "@/lib/cn";
import { HERO, pick } from "@/lib/content";
import { useUi } from "@/components/site/Providers";

const ISO = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(
    date.getDate(),
  ).padStart(2, "0")}`;

const startOfDay = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());
const addDays = (date: Date, days: number) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
const sameDay = (a: Date, b: Date) => ISO(a) === ISO(b);

function pretty(iso: string, locale: "en" | "bn") {
  if (!iso) return "";
  const date = new Date(`${iso}T12:00:00`);
  return new Intl.DateTimeFormat(locale === "bn" ? "bn-BD" : "en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
  }).format(date);
}

function monthLabel(date: Date, locale: "en" | "bn") {
  return new Intl.DateTimeFormat(locale === "bn" ? "bn-BD" : "en-GB", {
    month: "long",
    year: "numeric",
  }).format(date);
}

function weekdayLabels(locale: "en" | "bn") {
  const format = new Intl.DateTimeFormat(locale === "bn" ? "bn-BD" : "en-GB", { weekday: "narrow" });
  // 2024-01-01 was a Monday; start the week on Sunday.
  return Array.from({ length: 7 }, (_, index) => format.format(new Date(2024, 0, 7 + index)));
}

function weekdayStart(locale: "en" | "bn") {
  return 6; // Sunday, both locales
}

export function BookingDock() {
  const { locale } = useUi();
  const router = useRouter();
  const rootRef = useRef<HTMLDivElement>(null);

  const today = useMemo(() => startOfDay(new Date()), []);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(4);
  const [open, setOpen] = useState<"in" | "out" | "guests" | null>(null);
  const [view, setView] = useState<Date>(today);

  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 0;
    const diff = Date.parse(`${checkOut}T12:00:00`) - Date.parse(`${checkIn}T12:00:00`);
    return Math.max(0, Math.round(diff / 86_400_000));
  }, [checkIn, checkOut]);

  useEffect(() => {
    if (!open) return;
    const onDown = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpen(null);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(null);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const openPicker = (kind: "in" | "out" | "guests") => {
    setOpen((current) => (current === kind ? null : kind));
    if (kind === "in") {
      setView(checkIn ? new Date(`${checkIn}T12:00:00`) : today);
    }
    if (kind === "out" && checkIn) {
      // Start the departure view on the first selectable night, so a check-in
      // on the last day of a month does not open onto a fully disabled grid.
      const firstNight = new Date(`${checkIn}T12:00:00`);
      firstNight.setDate(firstNight.getDate() + 1);
      setView(firstNight);
    }
  };

  const pickDate = (date: Date) => {
    if (open === "in") {
      setCheckIn(ISO(date));
      if (checkOut && Date.parse(checkOut) <= Date.parse(ISO(date))) setCheckOut("");
      if (!checkOut) setOpen("out");
      else setOpen(null);
      return;
    }
    if (open === "out") {
      setCheckOut(ISO(date));
      setOpen(null);
    }
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const query = new URLSearchParams();
    if (checkIn) query.set("checkin", checkIn);
    if (checkOut) query.set("checkout", checkOut);
    query.set("guests", String(guests));
    router.push(`/booking?${query.toString()}`);
  };

  const weeks = useMemo(() => {
    const first = new Date(view.getFullYear(), view.getMonth(), 1);
    const offset = (first.getDay() - weekdayStart(locale) + 7) % 7;
    const start = addDays(first, -offset);
    return Array.from({ length: 6 }, (_, week) =>
      Array.from({ length: 7 }, (_, day) => addDays(start, week * 7 + day)),
    );
  }, [view, locale]);

  const days = weekdayLabels(locale);
  const nightWord = pick({ en: "night", bn: "রাত" }, locale);
  const nightsWord = pick({ en: "nights", bn: "রাত" }, locale);
  const villas = Math.ceil(guests / 8);

  return (
    <div ref={rootRef} className="relative hidden w-full md:block">
      <form
        onSubmit={submit}
        aria-label={pick(HERO.submit, locale)}
        className={cn(
          "grid w-full grid-cols-[1.02fr_auto_1.02fr_0.92fr_auto] items-stretch rounded-[18px]",
          "border border-[rgba(212,165,106,0.28)]",
          "bg-[rgba(15,22,18,0.80)] text-[#f6f3ec] shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_34px_80px_-40px_rgba(3,9,6,0.9)]",
          "backdrop-blur-[24px] backdrop-saturate-[1.4]",
        )}
      >
        <button
          type="button"
          onClick={() => openPicker("in")}
          aria-haspopup="dialog"
          aria-expanded={open === "in"}
          className={cn(
            "group flex flex-col items-start gap-1.5 rounded-l-[17px] px-6 py-4 text-left transition-colors duration-200",
            "hover:bg-[rgba(255,255,255,0.05)] focus-visible:bg-[rgba(255,255,255,0.06)]",
            open === "in" && "bg-[rgba(255,255,255,0.06)]",
          )}
        >
          <span className="flex items-center gap-2 text-[0.625rem] font-medium uppercase tracking-[0.16em] text-[#f6f3ec]/66">
            <CalendarDays className="h-3 w-3" strokeWidth={1.6} />
            {pick(HERO.checkIn, locale)}
          </span>
          <span className={cn("text-[0.9375rem] font-medium tracking-[0.01em]", !checkIn && "text-[#f6f3ec]/58")}>
            {checkIn ? pretty(checkIn, locale) : pick(HERO.selectDate, locale)}
          </span>
        </button>

        <div className="flex items-center justify-center self-stretch px-1 pt-5">
          <span
            aria-hidden="true"
            className={cn(
              "whitespace-nowrap rounded-full border px-2.5 py-1 text-[0.6875rem] font-medium tracking-[0.03em] transition-opacity duration-300",
              nights > 0
                ? "border-[rgba(212,165,106,0.35)] text-[#d4a56a] opacity-100"
                : "border-transparent opacity-0",
            )}
          >
            {nights > 0
              ? `${nights} ${nights === 1 ? nightWord : nightsWord}`
              : pick(HERO.noDates, locale)}
          </span>
        </div>

        <button
          type="button"
          onClick={() => openPicker("out")}
          aria-haspopup="dialog"
          aria-expanded={open === "out"}
          className={cn(
            "group flex flex-col items-start gap-1.5 border-l border-[rgba(255,255,255,0.12)] px-6 py-4 text-left transition-colors duration-200",
            "hover:bg-[rgba(255,255,255,0.05)] focus-visible:bg-[rgba(255,255,255,0.06)]",
            open === "out" && "bg-[rgba(255,255,255,0.06)]",
          )}
        >
          <span className="flex items-center gap-2 text-[0.625rem] font-medium uppercase tracking-[0.16em] text-[#f6f3ec]/66">
            <CalendarDays className="h-3 w-3" strokeWidth={1.6} />
            {pick(HERO.checkOut, locale)}
          </span>
          <span className={cn("text-[0.9375rem] font-medium tracking-[0.01em]", !checkOut && "text-[#f6f3ec]/58")}>
            {checkOut ? pretty(checkOut, locale) : pick(HERO.selectDate, locale)}
          </span>
        </button>

        <button
          type="button"
          onClick={() => openPicker("guests")}
          aria-haspopup="dialog"
          aria-expanded={open === "guests"}
          className={cn(
            "group flex flex-col items-start gap-1.5 border-l border-[rgba(255,255,255,0.12)] px-6 py-4 text-left transition-colors duration-200",
            "hover:bg-[rgba(255,255,255,0.05)] focus-visible:bg-[rgba(255,255,255,0.06)]",
            open === "guests" && "bg-[rgba(255,255,255,0.06)]",
          )}
        >
          <span className="text-[0.625rem] font-medium uppercase tracking-[0.16em] text-[#f6f3ec]/66">
            {pick(HERO.guests, locale)}
          </span>
          <span className="num text-[0.9375rem] font-medium tracking-[0.01em]">
            {locale === "bn"
              ? `${guests.toLocaleString("bn-BD")} জন`
              : `${guests} ${guests === 1 ? "Guest" : "Guests"}`}
            <span className="text-[#f6f3ec]/40"> · </span>
            <span className="text-[#f6f3ec]/70">
              {locale === "bn" ? `${villas.toLocaleString("bn-BD")} ভিলা` : `${villas} Villa${villas > 1 ? "s" : ""}`}
            </span>
          </span>
        </button>

        <div className="flex items-center p-2">
          <button
            type="submit"
            className="group/cta flex h-full min-h-[54px] items-center gap-2 rounded-[13px] bg-[#d4a56a] px-6 text-[0.875rem] font-medium text-[#121b16] transition-[background-color,transform,box-shadow] duration-300 ease-luxe hover:-translate-y-0.5 hover:bg-[#dfb37b] hover:shadow-[0_14px_28px_-16px_rgba(212,165,106,0.9)] active:translate-y-0"
          >
            {pick(HERO.submit, locale)}
            <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-luxe group-hover/cta:translate-x-1" strokeWidth={1.8} />
          </button>
        </div>

        <div className="col-span-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-[rgba(255,255,255,0.1)] px-6 py-2.5">
          <p className="text-[0.75rem] text-[rgba(246,243,236,0.88)]">{pick(HERO.checkNote, locale)}</p>
          <a
            href="tel:+8801766668475"
            className="num text-[0.75rem] text-[rgba(246,243,236,0.88)] underline decoration-[rgba(246,243,236,0.25)] underline-offset-4 transition-colors duration-200 hover:text-[#d4a56a]"
          >
            {pick(HERO.concierge, locale)} +880 1766 668475
          </a>
        </div>
      </form>

      {open && open !== "guests" && (
        <div
          role="dialog"
          aria-label={pick(HERO.calendar, locale)}
          className="absolute left-0 bottom-[calc(100%+10px)] z-30 w-[330px] rounded-2xl border border-[rgba(212,165,106,0.26)] bg-[rgba(14,21,17,0.96)] p-4 text-[#f6f3ec] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)] backdrop-blur-xl"
        >
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => setView(new Date(view.getFullYear(), view.getMonth() - 1, 1))}
              aria-label={pick(HERO.prevMonth, locale)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 transition-colors hover:border-white/35"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={1.6} />
            </button>
            <p className="text-[0.8125rem] font-medium tracking-[0.02em]">{monthLabel(view, locale)}</p>
            <button
              type="button"
              onClick={() => setView(new Date(view.getFullYear(), view.getMonth() + 1, 1))}
              aria-label={pick(HERO.nextMonth, locale)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 transition-colors hover:border-white/35"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={1.6} />
            </button>
          </div>

          <div className="mt-3 grid grid-cols-7 gap-y-1 text-center">
            {days.map((day, index) => (
              <span key={index} className="text-[0.5625rem] uppercase tracking-[0.08em] text-white/55">
                {day}
              </span>
            ))}
            {weeks.flat().map((date) => {
              const iso = ISO(date);
              const outside = date.getMonth() !== view.getMonth();
              const floor = open === "out" && checkIn ? new Date(`${checkIn}T12:00:00`) : today;
              const past = open === "out" ? date <= floor : date < floor;
              const isIn = checkIn === iso;
              const isOut = checkOut === iso;
              const between =
                checkIn && checkOut && Date.parse(iso) > Date.parse(checkIn) && Date.parse(iso) < Date.parse(checkOut);
              return (
                <button
                  key={iso}
                  type="button"
                  disabled={past}
                  onClick={() => pickDate(date)}
                  className={cn(
                    "num relative mx-auto flex h-9 w-9 items-center justify-center rounded-full text-[0.8125rem] transition-colors duration-150",
                    outside && "opacity-40",
                    past && "cursor-not-allowed opacity-30",
                    !past && !isIn && !isOut && "hover:bg-white/10",
                    isIn || isOut ? "bg-[#d4a56a] font-medium text-[#121b16]" : "text-[#f6f3ec]/85",
                    between && "bg-white/[0.07]",
                  )}
                >
                  {date.getDate().toLocaleString(locale === "bn" ? "bn-BD" : "en-GB")}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {open === "guests" && (
        <div
          role="dialog"
          aria-label={pick(HERO.guests, locale)}
          className="absolute right-[186px] bottom-[calc(100%+10px)] z-30 w-[248px] rounded-2xl border border-[rgba(212,165,106,0.26)] bg-[rgba(14,21,17,0.96)] p-4 text-[#f6f3ec] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)] backdrop-blur-xl"
        >
          <p className="text-[0.625rem] uppercase tracking-[0.16em] text-white/40">{pick(HERO.guests, locale)}</p>
          <div className="mt-3 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setGuests((value) => Math.max(1, value - 1))}
              aria-label={pick(HERO.fewerGuests, locale)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/18 transition-colors hover:border-[#d4a56a] hover:text-[#d4a56a]"
            >
              <Minus className="h-4 w-4" strokeWidth={1.8} />
            </button>
            <span className="num text-lg">{guests.toLocaleString(locale === "bn" ? "bn-BD" : "en-GB")}</span>
            <button
              type="button"
              onClick={() => setGuests((value) => Math.min(12, value + 1))}
              aria-label={pick(HERO.moreGuests, locale)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/18 transition-colors hover:border-[#d4a56a] hover:text-[#d4a56a]"
            >
              <Plus className="h-4 w-4" strokeWidth={1.8} />
            </button>
          </div>
          <p className="mt-3 text-[0.6875rem] leading-relaxed text-white/45">{pick(HERO.guestNote, locale)}</p>
        </div>
      )}
    </div>
  );
}
