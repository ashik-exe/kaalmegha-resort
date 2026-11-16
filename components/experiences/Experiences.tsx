"use client";

import { AMENITY_BN } from "@/lib/amenities-bn";
import { EXPERIENCES, pick } from "@/lib/content";
import { useUi } from "@/components/site/Providers";
import { AUTHENTIC_AMENITIES } from "@/lib/resort";

/** Amenities whose published photograph actually shows the activity. */
const SHOWN = [
  "hot-jacuzzi",
  "cycling",
  "hiking",
  "children-playground",
  "boat-ride",
  "sports-fields",
] as const;

export function Experiences() {
  const { locale } = useUi();

  const items = SHOWN.map((id) => AUTHENTIC_AMENITIES.find((item) => item.id === id)).filter(
    (item): item is (typeof AUTHENTIC_AMENITIES)[number] => Boolean(item),
  );

  return (
    <section id="experiences" aria-labelledby="experiences-title" className="border-t border-rule bg-sand">
      <div className="section-shell section-pad">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="rise eyebrow flex items-center gap-3 text-soft">
              <span aria-hidden="true" className="h-px w-7 bg-current opacity-50" />
              {pick(EXPERIENCES.eyebrow, locale)}
            </p>
            <h2 id="experiences-title" className="rise display-lg mt-5" style={{ animationDelay: "70ms" }}>
              {pick(EXPERIENCES.title, locale)}
            </h2>
          </div>
          <p className="rise lede max-w-[38ch] text-soft lg:col-span-5 lg:pb-2" style={{ animationDelay: "130ms" }}>
            {pick(EXPERIENCES.body, locale)}
          </p>
        </div>

        <ul className="mt-12 grid gap-x-12 gap-y-9 md:grid-cols-2">
          {items.map((item) => {
            const bn = AMENITY_BN[item.id];
            const title = locale === "bn" && bn ? bn.title : item.title;
            const description = locale === "bn" && bn ? bn.description : item.description;
            return (
              <li key={item.id} className="group flex items-start gap-5 sm:gap-6">
                <div className="media-frame w-[124px] shrink-0 border border-rule sm:w-[168px] lg:w-[188px]">
                  <picture>
                    <source srcSet={`/media/amenities/${item.id}.webp`} type="image/webp" />
                    <img
                      src={`/media/amenities/${item.id}.jpg`}
                      alt=""
                      width={360}
                      height={240}
                      loading="lazy"
                      decoding="async"
                      className="media-zoom aspect-[4/3]"
                    />
                  </picture>
                </div>
                <div className="min-w-0 pt-1">
                  <p className="meta text-clay/90">{item.category}</p>
                  <h3 className="display-md mt-1.5 !text-[1.25rem] sm:!text-[1.4rem]">{title}</h3>
                  <p className="mt-2 max-w-[34ch] text-[0.9375rem] leading-relaxed text-soft">
                    {description}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="mt-12 flex flex-col gap-3 border-t border-rule pt-6 sm:flex-row sm:items-center sm:gap-6">
          <p className="meta text-faint">{pick(EXPERIENCES.also, locale)}</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {EXPERIENCES.alsoItems[locale].map((label) => (
              <li key={label} className="text-[0.875rem] text-soft">
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
