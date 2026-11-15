"use client";

import { motion, useReducedMotion } from "framer-motion";
import { pick, STORY } from "@/lib/content";
import { useUi } from "@/components/site/Providers";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Sanctuary() {
  const { locale } = useUi();
  const reduceMotion = useReducedMotion();

  // Animate on mount rather than in-view: content must never depend on an
  // intersection observer firing (screenshots, print, reduced-motion, bots).
  const rise = (delay: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay: delay + 0.1, ease: EASE },
  });

  return (
    <section id="story" aria-labelledby="story-title" className="border-t border-rule bg-paper">
      <div className="section-shell section-pad">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <motion.p {...rise(0)} className="eyebrow flex items-center gap-3 text-soft">
              <span aria-hidden="true" className="h-px w-7 bg-current opacity-50" />
              {pick(STORY.eyebrow, locale)}
            </motion.p>

            <motion.h2 {...rise(0.06)} id="story-title" className="display-lg mt-5">
              {pick(STORY.title, locale)}
            </motion.h2>

            <motion.div {...rise(0.12)} className="mt-8 space-y-5">
              {STORY.body[locale].map((paragraph) => (
                <p key={paragraph} className="lede max-w-[46ch] text-soft">
                  {paragraph}
                </p>
              ))}
            </motion.div>

            <motion.dl
              {...rise(0.18)}
              className="mt-11 grid grid-cols-2 gap-x-8 gap-y-7 border-t border-rule pt-8"
            >
              {STORY.stats[locale].map((stat) => (
                <div key={stat.label}>
                  <dt className="order-2 mt-2 text-[0.75rem] leading-snug text-soft">{stat.label}</dt>
                  <dd className="display-md num order-1 text-ink">{stat.value}</dd>
                </div>
              ))}
            </motion.dl>
          </div>

          <motion.figure {...rise(0.1)} className="lg:col-span-7 lg:pl-6">
            {/* Overlay is positioned against the image, never the caption. */}
            <div className="relative pb-0 md:pb-10">
              <div className="media-frame relative border border-rule">
                <picture>
                  <source srcSet="/media/story/lawn.webp" type="image/webp" />
                  <img
                    src="/media/story/lawn.jpg"
                    alt={
                      locale === "bn"
                        ? "শালগাছের সারির দিকে তাক করা ভিলার লন ও খোলা বারান্দা"
                        : "A villa lawn and open veranda looking toward the sal line"
                    }
                    width={1200}
                    height={800}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[5/4] w-full object-cover md:aspect-[4/3]"
                  />
                </picture>
              </div>

              <div className="absolute -bottom-8 left-0 hidden w-[44%] overflow-hidden border-[10px] border-paper bg-raised shadow-[0_18px_40px_-28px_rgba(12,22,16,0.55)] md:block md:-bottom-10">
                <picture>
                  <source srcSet="/media/story/terrace.webp" type="image/webp" />
                  <img
                    src="/media/story/terrace.jpg"
                    alt={
                      locale === "bn"
                        ? "বাগানের দিকে খোলা কাঠের বারান্দা"
                        : "A timber veranda opening onto the garden"
                    }
                    width={900}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </picture>
              </div>
            </div>

            <figcaption className="caption mt-4 max-w-[46ch] text-soft md:mt-14">
              {pick(STORY.caption, locale)}
            </figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
