"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { HERO, pick } from "@/lib/content";
import { useUi } from "@/components/site/Providers";

const EASE = [0.16, 1, 0.3, 1] as const;

function BookingBar() {
  const { locale } = useUi();
  const router = useRouter();
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("4 guests");

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const query = new URLSearchParams();
    if (checkIn) query.set("checkin", checkIn);
    if (checkOut) query.set("checkout", checkOut);
    const count = guests.split(" ")[0];
    if (count) query.set("guests", count);
    const search = query.toString();
    router.push(`/booking${search ? `?${search}` : ""}`);
  };

  return (
    <form
      onSubmit={submit}
      className="hidden w-full grid-cols-[1.05fr_1.05fr_0.8fr_auto] items-stretch rounded-[18px] border border-[#e6dfd1] bg-[#fcfbf8] text-[#16211b] shadow-[0_30px_70px_-30px_rgba(4,12,8,0.7)] md:grid"
      aria-label={pick(HERO.submit, locale)}
    >
      <label className="flex flex-col gap-1.5 px-6 py-4">
        <span className="eyebrow text-[0.5625rem] tracking-[0.16em] text-[#16211b]/60">
          {pick(HERO.checkIn, locale)}
        </span>
        <input
          type="date"
          value={checkIn}
          onChange={(event) => setCheckIn(event.target.value)}
          className="field-shell num"
          aria-label={pick(HERO.checkIn, locale)}
        />
      </label>

      <label className="flex flex-col gap-1.5 border-l border-[#16211b]/12 px-6 py-4">
        <span className="eyebrow text-[0.5625rem] tracking-[0.16em] text-[#16211b]/60">
          {pick(HERO.checkOut, locale)}
        </span>
        <input
          type="date"
          value={checkOut}
          onChange={(event) => setCheckOut(event.target.value)}
          className="field-shell num"
          aria-label={pick(HERO.checkOut, locale)}
        />
      </label>

      <label className="flex flex-col gap-1.5 border-l border-[#16211b]/12 px-6 py-4">
        <span className="eyebrow text-[0.5625rem] tracking-[0.16em] text-[#16211b]/60">
          {pick(HERO.guests, locale)}
        </span>
        <select
          value={guests}
          onChange={(event) => setGuests(event.target.value)}
          className="field-shell cursor-pointer appearance-none pr-4"
          aria-label={pick(HERO.guests, locale)}
        >
          {HERO.guestOptions[locale].map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>

      <div className="flex items-center p-2">
        <button type="submit" className="btn btn-primary h-full min-h-[52px] px-6">
          {pick(HERO.submit, locale)}
          <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
        </button>
      </div>

      <div className="col-span-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-[#16211b]/10 px-6 py-2.5">
        <p className="text-[0.625rem] font-medium uppercase tracking-[0.14em] text-[#16211b]/55">
          {pick(HERO.checkNote, locale)}
        </p>
        <p className="num text-[0.625rem] font-medium uppercase tracking-[0.14em] text-[#16211b]/45">
          +880 1766 668475
        </p>
      </div>
    </form>
  );
}

export function Hero() {
  const { locale } = useUi();
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "9%"]);

  const rise = (delay: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.95, delay, ease: EASE },
  });

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="relative isolate min-h-[100svh] overflow-hidden bg-forest text-[#f2ede2]"
    >
      <motion.div
        style={reduceMotion ? undefined : { y: imageY }}
        className="absolute inset-0 -bottom-[4%]"
      >
        <div className="h-full w-full">
          <picture>
          <source
            media="(min-width: 768px)"
            srcSet="/media/hero-forest-900.webp 900w, /media/hero-forest-1200.webp 1200w, /media/hero-forest-1470.webp 1470w"
            sizes="100vw"
            type="image/webp"
          />
          <source
            media="(min-width: 768px)"
            srcSet="/media/hero-forest-900.jpg 900w, /media/hero-forest-1200.jpg 1200w, /media/hero-forest.jpg 1470w"
            sizes="100vw"
          />
          <source
            srcSet="/media/hero-forest-portrait-480.webp 480w, /media/hero-forest-portrait-640.webp 640w, /media/hero-forest-portrait-800.webp 800w"
            sizes="100vw"
            type="image/webp"
          />
          <img
            src="/media/hero-forest-portrait-640.jpg"
            srcSet="/media/hero-forest-portrait-480.jpg 480w, /media/hero-forest-portrait-640.jpg 640w, /media/hero-forest-portrait-800.jpg 800w"
            sizes="100vw"
            alt={pick(HERO.imageAlt, locale)}
            width={800}
            height={792}
            fetchPriority="high"
            className="h-full w-full object-cover object-[50%_45%] md:object-center"
          />
        </picture>
        </div>
      </motion.div>

      {/* Legibility scrim — weighted to the left, where the type sits. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(100deg,rgba(7,16,11,0.86)_0%,rgba(8,18,12,0.5)_38%,rgba(10,20,13,0.06)_70%,rgba(10,20,13,0.24)_100%)] md:block"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_top,rgba(7,16,11,0.95)_0%,rgba(8,18,12,0.74)_36%,rgba(9,19,13,0.28)_66%,rgba(9,19,13,0)_88%)] md:hidden"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[52%] bg-gradient-to-t from-[#07100b]/86 via-[#0a1610]/22 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(120%_85%_at_2%_100%,rgba(154,107,50,0.22),rgba(154,107,50,0)_58%)] mix-blend-soft-light"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[42%] bg-[linear-gradient(to_bottom,rgba(8,17,12,0.56)_0%,rgba(8,17,12,0.30)_38%,rgba(8,17,12,0.08)_70%,transparent_100%)]"
      />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-shell flex-col justify-end px-5 pb-7 pt-32 md:px-8 lg:px-10 lg:pb-10">
        <div className="max-w-[58rem]">
          <motion.p
            {...rise(0.15)}
            className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.75rem] font-medium uppercase leading-[1.6] tracking-[0.16em] text-[#efe7d5]/85"
          >
            <span aria-hidden="true" className="hidden h-px w-7 shrink-0 bg-current opacity-60 sm:block" />
            {pick(HERO.eyebrow, locale)}
          </motion.p>

          <motion.h1
            {...rise(0.25)}
            id="hero-title"
            className="display-xl mt-5 text-[#f6f1e6]"
          >
            <span className="block">{pick(HERO.titleLead, locale)}</span>
            <span className="block text-[#ded2b8]">{pick(HERO.titleTail, locale)}</span>
          </motion.h1>

          <motion.p
            {...rise(0.38)}
            className="lede mt-6 max-w-[46ch] text-[#ece5d8]/85"
          >
            {pick(HERO.body, locale)}
          </motion.p>

          <motion.ul
            {...rise(0.46)}
            className="mt-7 flex flex-wrap items-center gap-x-2.5 gap-y-2 border-t border-[#efe7d5]/20 pt-5 text-[0.625rem] font-medium uppercase tracking-[0.1em] text-[#efe7d5]/85 sm:gap-x-4 sm:gap-y-2 sm:border-0 sm:pt-0 sm:text-[0.6875rem] sm:tracking-[0.14em]"
          >
            {HERO.facts[locale].map((fact, index) => (
              <li key={fact} className="flex items-center gap-2 sm:gap-4">
                {index > 0 && (
                  <span aria-hidden="true" className="h-3 w-px bg-current opacity-40" />
                )}
                <span>{fact}</span>
              </li>
            ))}
          </motion.ul>

          <motion.div {...rise(0.54)} className="mt-8">
            <a href="#villas" className="link-quiet group text-[#f2ebdc]">
              {pick(HERO.secondaryCta, locale)}
              <ArrowDown
                className="h-4 w-4 transition-transform duration-500 ease-luxe group-hover:translate-y-0.5"
                strokeWidth={1.5}
              />
            </a>
          </motion.div>
        </div>

        <motion.div {...rise(0.64)} className="mt-10 w-full md:mt-12">
          <BookingBar />
          <div className="mt-8 md:hidden">
            <a href="/booking" className="btn btn-linen w-full justify-center">
              {pick(HERO.primaryCta, locale)}
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
            </a>
            <p className="mt-3 text-center text-[0.6875rem] uppercase tracking-[0.14em] text-[#e9e2d4]/65">
              {pick(HERO.checkNote, locale)}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
