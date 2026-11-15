"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { formatBdt, bnDigits, pick, prettyVillaName, VILLAS_SECTION, TIER_BN } from "@/lib/content";
import { useUi } from "@/components/site/Providers";
import { VILLAS_DATA, type Villa } from "@/lib/resort";
import { VILLA_BN, VILLA_EN } from "@/lib/villa-copy";

const TIER_ORDER = ["Royal", "Presidential", "Super Luxury", "Luxury", "Deluxe"] as const;

function VillaCard({ villa }: { villa: Villa }) {
  const { locale } = useUi();
  const bn = VILLA_BN[villa.id];
  const capacity = locale === "bn" && bn ? bn.capacity : villa.capacity;
  const blurb = locale === "bn" && bn ? bn.blurb : VILLA_EN[villa.id] ?? villa.description;
  const features =
    locale === "bn" && bn ? bn.features : villa.features.slice(0, 3);

  return (
    <article className="group flex flex-col">
      <Link
        href={`/booking?villa=${villa.id}`}
        className="block overflow-hidden bg-raised"
        tabIndex={-1}
        aria-hidden="true"
      >
        <picture>
          <source srcSet={`/media/villas/${villa.id}.webp`} type="image/webp" />
          <img
            src={`/media/villas/${villa.id}.jpg`}
            alt=""
            width={750}
            height={500}
            loading="lazy"
            decoding="async"
            className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.025]"
          />
        </picture>
      </Link>

      <div className="mt-4 flex items-baseline justify-between gap-3">
        <p className="eyebrow text-faint">
          {locale === "bn" ? (TIER_BN[villa.tier] ?? villa.tier) : villa.tier}
          {villa.tag && (
            <span className="ml-2 normal-case tracking-normal text-clay">
              · {villa.tag}
            </span>
          )}
        </p>
        <p className="num text-sm text-soft">
          {formatBdt(villa.pricePerNight, locale)}
          <span className="sr-only"> {pick(VILLAS_SECTION.perNight, locale)}</span>
        </p>
      </div>

      <h3 className="display-md mt-1.5">
        <Link href={`/booking?villa=${villa.id}`} className="transition-colors hover:text-clay">
          {prettyVillaName(villa.name)}
        </Link>
      </h3>

      <p className="mt-2 min-h-[3.4rem] text-[0.9375rem] leading-relaxed text-soft">{blurb}</p>

      <dl className="mt-4 grid grid-cols-3 gap-2 border-t border-rule pt-3 text-faint">
        <div>
          <dt className="meta">{pick(VILLAS_SECTION.sleeps, locale)}</dt>
          <dd className="mt-1 text-[0.75rem] text-ink">{capacity}</dd>
        </div>
        <div>
          <dt className="meta">{pick(VILLAS_SECTION.bedrooms, locale)}</dt>
          <dd className="num mt-1 text-[0.75rem] text-ink">
            {locale === "bn" ? bnDigits(villa.bedrooms) : villa.bedrooms}
          </dd>
        </div>
        <div>
          <dt className="meta">{pick(VILLAS_SECTION.bathrooms, locale)}</dt>
          <dd className="num mt-1 text-[0.75rem] text-ink">
            {locale === "bn" ? bnDigits(villa.bathrooms) : villa.bathrooms}
          </dd>
        </div>
      </dl>

      <ul className="mt-4 space-y-1.5 text-[0.8125rem] text-soft">
        {features.map((feature) => (
          <li key={feature} className="villa-feature flex gap-2.5">
            <span aria-hidden="true" className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-clay" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <Link
        href={`/booking?villa=${villa.id}`}
        className="link-quiet mt-5 self-start text-[0.8125rem]"
      >
        {pick(VILLAS_SECTION.select, locale)}
        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
      </Link>
    </article>
  );
}

export function Villas() {
  const { locale } = useUi();
  const [tier, setTier] = useState<string>("all");

  const tiers = useMemo(
    () =>
      TIER_ORDER.filter((candidate) =>
        VILLAS_DATA.some((villa) => villa.tier === candidate),
      ),
    [],
  );

  const shown = useMemo(
    () => (tier === "all" ? VILLAS_DATA : VILLAS_DATA.filter((villa) => villa.tier === tier)),
    [tier],
  );

  return (
    <section id="villas" aria-labelledby="villas-title" className="border-t border-rule bg-paper">
      <div className="mx-auto max-w-shell px-5 py-20 md:px-8 md:py-28 lg:px-10">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow flex items-center gap-3 text-soft">
              <span aria-hidden="true" className="h-px w-7 bg-current opacity-50" />
              {pick(VILLAS_SECTION.eyebrow, locale)}
            </p>
            <h2 id="villas-title" className="display-lg mt-5">
              {pick(VILLAS_SECTION.title, locale)}
            </h2>
          </div>
          <p className="lede max-w-[42ch] text-soft lg:col-span-5 lg:pb-2">
            {pick(VILLAS_SECTION.body, locale)}
          </p>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-2 border-y border-rule py-3 md:mt-14">
          <button
            type="button"
            onClick={() => setTier("all")}
            aria-pressed={tier === "all"}
            className={cn(
              "rounded-full px-4 py-2 text-[0.75rem] font-medium tracking-[0.02em] transition-colors",
              tier === "all"
                ? "bg-ink text-paper"
                : "border border-rule text-soft hover:text-ink",
            )}
          >
            {pick(VILLAS_SECTION.all, locale)}
          </button>
          {tiers.map((candidate) => (
            <button
              key={candidate}
              type="button"
              onClick={() => setTier(candidate)}
              aria-pressed={tier === candidate}
              className={cn(
                "rounded-full px-4 py-2 text-[0.75rem] font-medium tracking-[0.02em] transition-colors",
                tier === candidate
                  ? "bg-ink text-paper"
                  : "border border-rule text-soft hover:text-ink",
              )}
            >
              {locale === "bn" ? (TIER_BN[candidate] ?? candidate) : candidate}
            </button>
          ))}
          <span className="num ml-auto text-[0.75rem] text-faint">
            {locale === "bn" ? bnDigits(shown.length) : shown.length}
            {" / "}
            {locale === "bn" ? bnDigits(VILLAS_DATA.length) : VILLAS_DATA.length}
          </span>
        </div>

        <div className="mt-10 grid gap-x-7 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((villa) => (
            <VillaCard key={villa.id} villa={villa} />
          ))}
        </div>

        {shown.length === 0 && (
          <p className="mt-10 text-soft">{pick(VILLAS_SECTION.empty, locale)}</p>
        )}
      </div>
    </section>
  );
}
