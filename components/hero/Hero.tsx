"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { HERO, pick } from "@/lib/content";
import { useUi } from "@/components/site/Providers";
import { BookingDock } from "./BookingDock";

const EASE = [0.16, 1, 0.3, 1] as const;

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
        className="absolute inset-0 bg-[linear-gradient(100deg,rgba(7,16,11,0.86)_0%,rgba(8,18,12,0.5)_38%,rgba(10,20,13,0.06)_70%,rgba(10,20,13,0.24)_100%)]"
      />
      {/* A local, soft vignette directly behind the headline and subhead. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[68%] bg-[radial-gradient(78%_88%_at_8%_78%,rgba(5,12,8,0.74),rgba(6,14,9,0.34)_48%,rgba(6,14,9,0)_78%)] md:h-[74%]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(120%_85%_at_2%_100%,rgba(154,107,50,0.22),rgba(154,107,50,0)_58%)] mix-blend-soft-light"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[42%] bg-[linear-gradient(to_bottom,rgba(8,17,12,0.56)_0%,rgba(8,17,12,0.30)_38%,rgba(8,17,12,0.08)_70%,transparent_100%)]"
      />

      <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-shell flex-col justify-end px-5 pb-6 pt-24 md:px-8 md:pb-8 lg:px-10 lg:pb-10 lg:pt-32">
        <div className="max-w-[56rem]">
          <motion.p
            {...rise(0.12)}
            className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.6875rem] font-medium uppercase leading-[1.7] tracking-[0.18em] text-[#efe7d5]/80"
          >
            <span aria-hidden="true" className="hidden h-px w-7 shrink-0 bg-current opacity-55 sm:block" />
            {pick(HERO.eyebrow, locale)}
          </motion.p>

          <motion.h1 {...rise(0.2)} id="hero-title" className="display-xl mt-4 text-[#f7f2e7]">
            <span className="block">{pick(HERO.titleLead, locale)}</span>
            <span className="block text-[#ddc9a4]">{pick(HERO.titleTail, locale)}</span>
          </motion.h1>

          <motion.p {...rise(0.3)} className="lede mt-5 max-w-[44ch] text-[#ece5d8]/85">
            {pick(HERO.body, locale)}
          </motion.p>

          <motion.ul
            {...rise(0.38)}
            className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/15 pt-4 text-[0.625rem] font-medium uppercase tracking-[0.13em] text-[#efe7d5]/82 sm:gap-x-5 sm:text-[0.6875rem]"
          >
            {HERO.facts[locale].map((fact, index) => (
              <li key={fact} className="flex items-center gap-4 sm:gap-5">
                {index > 0 && <span aria-hidden="true" className="h-3 w-px bg-white/22" />}
                <span>{fact}</span>
              </li>
            ))}
          </motion.ul>

          <motion.div {...rise(0.46)} className="mt-6">
            <a href="#villas" className="link-quiet group text-[0.875rem] text-[#f2ebdc]">
              {pick(HERO.secondaryCta, locale)}
              <motion.span
                aria-hidden="true"
                className="inline-flex"
                animate={reduceMotion ? undefined : { y: [0, 3, 0] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", delay: 1.6 }}
              >
                <ArrowDown className="h-4 w-4" strokeWidth={1.5} />
              </motion.span>
            </a>
          </motion.div>
        </div>

        <motion.div {...rise(0.54)} className="mt-7 w-full md:mt-10">
          <BookingDock />

          {/* Mobile keeps one high-craft primary action above the fold. */}
          <a
            href="/booking"
            className="group/cta flex h-14 w-full items-center justify-center gap-2 rounded-full bg-[#d4a56a] text-[0.9375rem] font-medium text-[#121b16] shadow-[0_16px_36px_-20px_rgba(212,165,106,0.9)] transition-transform duration-300 ease-luxe active:translate-y-px md:hidden"
          >
            {pick(HERO.submit, locale)}
            <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-luxe group-hover/cta:translate-x-1" strokeWidth={1.8} />
          </a>
          <p className="mt-3 text-center text-[0.6875rem] text-[rgba(246,243,236,0.78)] md:hidden">
            {pick(HERO.checkNote, locale)}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
