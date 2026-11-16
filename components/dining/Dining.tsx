"use client";

import { useMemo, useState } from "react";
import { cn } from "@/lib/cn";
import { DINING, pick } from "@/lib/content";
import { useUi } from "@/components/site/Providers";
import { VERIFIED_DINING_PACKAGES } from "@/lib/resort";

export function Dining() {
  const { locale } = useUi();
  const [packageId, setPackageId] = useState(VERIFIED_DINING_PACKAGES[0].id);
  const [cuisineIndex, setCuisineIndex] = useState(0);

  const pkg = useMemo(
    () => VERIFIED_DINING_PACKAGES.find((item) => item.id === packageId) ?? VERIFIED_DINING_PACKAGES[0],
    [packageId],
  );

  const cuisine = pkg.cuisines[Math.min(cuisineIndex, pkg.cuisines.length - 1)];

  return (
    <section id="dining" aria-labelledby="dining-title" className="border-t border-rule bg-paper">
      <div className="section-shell section-pad">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="rise eyebrow flex items-center gap-3 text-soft">
              <span aria-hidden="true" className="h-px w-7 bg-current opacity-50" />
              {pick(DINING.eyebrow, locale)}
            </p>
            <h2 id="dining-title" className="rise display-lg mt-5" style={{ animationDelay: "70ms" }}>
              {pick(DINING.title, locale)}
            </h2>
          </div>
          <p className="rise lede max-w-[40ch] text-soft lg:col-span-5 lg:pb-2" style={{ animationDelay: "130ms" }}>
            {pick(DINING.body, locale)}
          </p>
        </div>

        <div className="mt-12 overflow-hidden bg-raised">
          <picture>
            <source srcSet="/media/dining/kitchen.webp" type="image/webp" />
            <img
              src="/media/dining/kitchen.jpg"
              alt={
                locale === "bn"
                  ? "কালমেঘার রান্নাঘরে শিশুদের সঙ্গে শেফ"
                  : "A chef working with two children at the Kaalmegha kitchen counter"
              }
              width={1600}
              height={1067}
              loading="lazy"
              decoding="async"
              className="aspect-[16/9] w-full object-cover object-[50%_45%] md:aspect-[21/9]"
            />
          </picture>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-2 border-y border-rule py-3">
          <span className="meta mr-2 text-faint">{pick(DINING.package, locale)}</span>
          {VERIFIED_DINING_PACKAGES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setPackageId(item.id);
                setCuisineIndex(0);
              }}
              aria-pressed={packageId === item.id}
              className={cn(
                "rounded-full px-4 py-2 text-[0.75rem] font-medium transition-colors",
                packageId === item.id
                  ? "bg-ink text-paper"
                  : "border border-rule text-soft hover:text-ink",
              )}
            >
              {locale === "bn" ? item.tierNameBn : item.tierName}
              <span className={cn("num ml-2", packageId === item.id ? "opacity-80" : "text-soft")}>
                {item.formattedPrice}
              </span>
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="display-md">
              {locale === "bn" ? pkg.taglineBn : pkg.tagline}
            </p>
            <p className="caption mt-4 max-w-[38ch] text-soft">{pkg.pricingNotice}</p>
            {pkg.badge && (
              <p className="meta mt-5 inline-block rounded-full border border-clay/40 px-3 py-1.5 text-clay">
                {pkg.badge}
              </p>
            )}

            <div className="mt-7 flex flex-wrap gap-2">
              {pkg.cuisines.map((option, index) => (
                <button
                  key={option.cuisine}
                  type="button"
                  onClick={() => setCuisineIndex(index)}
                  aria-pressed={index === cuisineIndex}
                  className={cn(
                    "rounded-full px-3.5 py-2 text-[0.75rem] font-medium transition-colors",
                    index === cuisineIndex
                      ? "bg-forest text-onforest"
                      : "border border-rule text-soft hover:text-ink",
                  )}
                >
                  {locale === "bn" ? option.cuisineBn : option.cuisine}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-rule pb-3">
              <h3 className="display-md !text-[1.35rem]">
                {locale === "bn" ? cuisine.cuisineBn : cuisine.cuisine}
              </h3>
              <p className="meta text-faint">
                {locale === "bn"
                  ? `${pkg.cuisines.length} মেনু · ৩ কোর্স`
                  : `${cuisine.courses.length} courses`}
              </p>
            </div>

            {locale === "en" && (
              <p className="lede mt-4 max-w-[62ch] text-soft">{cuisine.description}</p>
            )}

            <div className="mt-7 grid gap-8 sm:grid-cols-3 sm:gap-6">
              {cuisine.courses.map((course) => (
                <div key={course.courseName}>
                  <p className="meta text-clay">
                    {locale === "bn" ? course.courseNameBn : course.courseName}
                  </p>
                  <ul className="mt-3 space-y-2.5 border-t border-rule pt-3.5">
                    {course.items.map((item) => (
                      <li key={item} className="text-[0.875rem] leading-relaxed text-soft">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
