"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Moon, Sun } from "lucide-react";
import { cn } from "@/lib/cn";
import { HEADER, NAV_LINKS, pick } from "@/lib/content";
import { useUi } from "./Providers";
import { Wordmark } from "./Mark";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Header() {
  const { locale, setLocale, theme, toggleTheme } = useUi();
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  const overlayPage = pathname === "/";
  const lightSurface = overlayPage && !scrolled;

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > 60);
        frame = 0;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const switchLocale = useCallback(() => {
    setLocale(locale === "en" ? "bn" : "en");
  }, [locale, setLocale]);

  const tone = lightSurface ? "text-[#f7f2e7]" : "text-ink";
  const surface = lightSurface
    ? "border-transparent bg-transparent"
    : "border-rule bg-paper/[0.86] shadow-[0_1px_0_rgba(255,255,255,0.35)_inset,0_10px_30px_-24px_rgba(10,20,14,0.45)] backdrop-blur-xl backdrop-saturate-150";

  /* Controls sit over photography on the hero, so they carry their own scrim. */
  const control = lightSurface
    ? "border-[rgba(255,255,255,0.22)] bg-[rgba(15,22,18,0.65)] text-[#f9f4ea] hover:border-[rgba(255,255,255,0.45)] hover:bg-[rgba(15,22,18,0.82)]"
    : "border-rule bg-raised text-ink hover:border-bronze hover:text-clay";

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,color,box-shadow,backdrop-filter] duration-[350ms] ease-luxe",
          surface,
          tone,
        )}
      >
        <div
          className={cn(
            "mx-auto flex max-w-shell items-center justify-between gap-6 px-5 transition-[height] duration-[350ms] ease-luxe md:px-8 lg:px-10",
            scrolled ? "h-[var(--header-h-compact)]" : "h-[var(--header-h)]",
          )}
        >
          <Link
            href="/"
            className="flex items-center rounded-sm py-2"
            aria-label="Kaalmegha Country Club & Resort — home"
          >
            <span className="hidden sm:block">
              <Wordmark />
            </span>
            <span className="sm:hidden">
              <Wordmark compact />
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative py-2 text-[0.8125rem] font-medium tracking-[0.01em] opacity-80 transition-opacity hover:opacity-100"
              >
                {pick(link.label, locale)}
                <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-current transition-transform duration-300 ease-out-expo group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <button
              type="button"
              onClick={switchLocale}
              aria-label={pick(HEADER.languageLabel, locale)}
              className={cn(
                "flex h-10 min-w-[62px] items-center justify-center rounded-full border px-3.5 text-[0.75rem] font-medium tracking-[0.06em] transition-colors duration-200",
                control,
              )}
            >
              {pick(HEADER.language, locale)}
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={pick(HEADER.theme, locale)}
              className={cn(
                "hidden h-10 w-10 items-center justify-center rounded-full border transition-colors duration-200 sm:flex",
                control,
              )}
            >
              {theme === "light" ? (
                <Moon className="h-[15px] w-[15px]" strokeWidth={1.5} />
              ) : (
                <Sun className="h-[15px] w-[15px]" strokeWidth={1.5} />
              )}
            </button>

            <Link
              href="/booking"
              className={cn(
                "ml-1 hidden h-10 min-h-0 items-center gap-2 rounded-full border px-5 text-[0.8125rem] font-medium transition-colors duration-300 ease-luxe lg:inline-flex",
                lightSurface
                  ? "border-[rgba(246,243,236,0.28)] bg-[rgba(246,243,236,0.12)] text-[#f7f2e7] hover:border-[rgba(246,243,236,0.5)] hover:bg-[rgba(246,243,236,0.2)]"
                  : "border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-paper",
              )}
            >
              {pick(HEADER.book, locale)}
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
            </Link>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={pick(HEADER.menu, locale)}
              aria-expanded={open}
              className={cn(
                "ml-0.5 flex h-11 w-11 items-center justify-center rounded-full border transition-colors duration-200 lg:hidden",
                control,
              )}
            >
              <span className="flex w-4 flex-col gap-[5px]">
                <span className="h-px w-full bg-current" />
                <span className="h-px w-full bg-current" />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="fixed inset-0 z-[60] flex flex-col bg-forest text-onforest grain overflow-hidden"
          >
            <div className="flex h-[var(--header-h)] shrink-0 items-center justify-between px-5 md:px-8">
              <Wordmark />
              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpen(false)}
                aria-label={pick(HEADER.close, locale)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-onforest/25"
              >
                <span className="relative block h-4 w-4">
                  <span className="absolute left-0 top-1/2 h-px w-full rotate-45 bg-current" />
                  <span className="absolute left-0 top-1/2 h-px w-full -rotate-45 bg-current" />
                </span>
              </button>
            </div>

            <nav
              aria-label="Mobile"
              className="flex flex-1 flex-col justify-center gap-1 px-5 md:px-8"
            >
              {NAV_LINKS.map((link, index) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 + index * 0.045, duration: 0.5, ease: EASE }}
                  className="group flex items-baseline gap-4 border-b border-onforest/12 py-4"
                >
                  <span className="num w-6 text-[0.625rem] tracking-[0.14em] opacity-45">
                    0{index + 1}
                  </span>
                  <span className="display-md !text-[clamp(1.75rem,7vw,2.5rem)] transition-colors group-hover:text-[#e5d3ae]">
                    {pick(link.label, locale)}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="shrink-0 border-t border-onforest/12 px-5 py-6 md:px-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <span className="eyebrow opacity-50">{pick(HEADER.hotline, locale)}</span>
                  <a href="tel:+8801766668475" className="text-lg tracking-wide">
                    +880 1766 668475
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={switchLocale}
                    aria-label={pick(HEADER.languageLabel, locale)}
                    className="rounded-full border border-onforest/25 px-4 py-2 text-[0.6875rem] font-medium uppercase tracking-[0.14em]"
                  >
                    {pick(HEADER.language, locale)}
                  </button>
                  <button
                    type="button"
                    onClick={toggleTheme}
                    aria-label={pick(HEADER.theme, locale)}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-onforest/25"
                  >
                    {theme === "light" ? (
                      <Moon className="h-4 w-4" strokeWidth={1.5} />
                    ) : (
                      <Sun className="h-4 w-4" strokeWidth={1.5} />
                    )}
                  </button>
                </div>
              </div>
              <div className="mt-5 flex items-center justify-between gap-4">
                <p className="caption opacity-55">{pick(HEADER.menuNote, locale)}</p>
                <Link
                  href="/booking"
                  onClick={() => setOpen(false)}
                  className="btn btn-linen min-h-0 h-11 px-5 text-[0.8125rem]"
                >
                  {pick(HEADER.book, locale)}
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
