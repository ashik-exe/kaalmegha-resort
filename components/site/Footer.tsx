"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FOOTER, LOCATION, pick } from "@/lib/content";
import { useUi } from "@/components/site/Providers";
import { Wordmark } from "@/components/site/Mark";
import { RESORT_CONTACT } from "@/lib/resort";

export function Footer() {
  const { locale } = useUi();
  const { resortOffice, headOffice, hotlines, email } = RESORT_CONTACT;

  return (
    <footer className="border-t border-onforest/10 bg-forest text-onforest">
      <div className="section-shell py-16 md:py-24">
        <div className="flex flex-col gap-8 border-b border-onforest/15 pb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <Wordmark />
            <p className="display-md mt-6 max-w-[22ch] !text-[1.5rem] text-onforest/80">
              {pick(FOOTER.tagline, locale)}
            </p>
          </div>
          <Link href="/booking" className="btn btn-linen shrink-0">
            {pick(FOOTER.book, locale)}
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
          </Link>
        </div>

        <div className="grid gap-10 py-10 sm:grid-cols-2 lg:grid-cols-4">
          <nav aria-label={pick(FOOTER.stay, locale)}>
            <h2 className="eyebrow opacity-65">{pick(FOOTER.stay, locale)}</h2>
            <ul className="mt-4 space-y-2.5 text-[0.9375rem]">
              <li>
                <a href="/#story" className="opacity-80 transition-colors duration-200 hover:text-[#d4a56a] hover:opacity-100">
                  {pick(FOOTER.theForest, locale)}
                </a>
              </li>
              <li>
                <a href="/#villas" className="opacity-80 transition-colors duration-200 hover:text-[#d4a56a] hover:opacity-100">
                  {pick(FOOTER.allVillas, locale)}
                </a>
              </li>
              <li>
                <a href="/#dining" className="opacity-80 transition-colors duration-200 hover:text-[#d4a56a] hover:opacity-100">
                  {pick(FOOTER.dining, locale)}
                </a>
              </li>
              <li>
                <Link href="/booking" className="opacity-80 transition-colors duration-200 hover:text-[#d4a56a] hover:opacity-100">
                  {pick(FOOTER.book, locale)}
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="eyebrow opacity-65">{pick(FOOTER.visit, locale)}</h2>
            <address className="mt-4 space-y-3 text-[0.875rem] not-italic leading-relaxed opacity-80">
              <p>
                <span className="block text-[0.6875rem] uppercase tracking-[0.12em] opacity-70">
                  {pick(LOCATION.resortOffice, locale)}
                </span>
                {resortOffice.address}
              </p>
              <p>
                <span className="block text-[0.6875rem] uppercase tracking-[0.12em] opacity-70">
                  {pick(LOCATION.headOffice, locale)}
                </span>
                {headOffice.address}
              </p>
            </address>
          </div>

          <div>
            <h2 className="eyebrow opacity-65">{pick(FOOTER.contact, locale)}</h2>
            <ul className="mt-4 space-y-2.5 text-[0.9375rem]">
              {hotlines.map((number) => (
                <li key={number}>
                  <a
                    href={`tel:+88${number}`}
                    className="num opacity-80 transition-colors duration-200 hover:text-[#d4a56a] hover:opacity-100"
                  >
                    +880 {number.slice(0, 4)} {number.slice(4)}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${email}`}
                  className="underline decoration-onforest/25 underline-offset-4 opacity-80 transition-colors duration-200 hover:text-[#d4a56a] hover:opacity-100"
                >
                  {email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="eyebrow opacity-65">{pick(FOOTER.goodToKnow, locale)}</h2>
            <ul className="mt-4 max-w-[32ch] space-y-2.5 text-[0.8125rem] leading-relaxed opacity-75">
              <li>{pick(LOCATION.hours, locale)}</li>
              <li>{pick(FOOTER.lateCheckout, locale)}</li>
              <li>{pick(FOOTER.capacityNote, locale)}</li>
              <li>{pick(FOOTER.ratesNote, locale)}</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-onforest/15 pt-6 text-[0.75rem] opacity-70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {pick(FOOTER.rights, locale)}
          </p>
          <p className="num">Talepabad · Kalmegha 1950 · Gazipur</p>
        </div>
      </div>
    </footer>
  );
}
