"use client";

import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { LOCATION, pick } from "@/lib/content";
import { useUi } from "@/components/site/Providers";
import { RESORT_CONTACT } from "@/lib/resort";

const telHref = (number: string) => `tel:+88${number}`;
const prettyPhone = (number: string) => `+880 ${number.slice(0, 4)} ${number.slice(4)}`;

export function Location() {
  const { locale } = useUi();
  const { resortOffice, headOffice, hotlines, googleMapsUrl, email } = RESORT_CONTACT;

  const mapSrc =
    "https://maps.google.com/maps?q=Kaalmegha%20Country%20Club%20and%20Resort%20Gazipur&z=13&output=embed";

  return (
    <section id="location" aria-labelledby="location-title" className="border-t border-rule bg-raised">
      <div className="section-shell section-pad">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="rise eyebrow flex items-center gap-3 text-soft">
              <span aria-hidden="true" className="h-px w-7 bg-current opacity-50" />
              {pick(LOCATION.eyebrow, locale)}
            </p>
            <h2 id="location-title" className="rise display-lg mt-5" style={{ animationDelay: "70ms" }}>
              {pick(LOCATION.title, locale)}
            </h2>
            <p className="rise lede mt-5 max-w-[42ch] text-soft" style={{ animationDelay: "130ms" }}>{pick(LOCATION.body, locale)}</p>

            <dl className="mt-9 space-y-6 border-t border-rule pt-7">
              <div>
                <dt className="meta text-faint">{pick(LOCATION.resortOffice, locale)}</dt>
                <dd className="mt-1.5 flex gap-2.5 text-[0.9375rem] leading-relaxed">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-clay" strokeWidth={1.5} />
                  <span>{resortOffice.address}</span>
                </dd>
              </div>
              <div>
                <dt className="meta text-faint">{pick(LOCATION.headOffice, locale)}</dt>
                <dd className="mt-1.5 flex gap-2.5 text-[0.9375rem] leading-relaxed">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-clay" strokeWidth={1.5} />
                  <span>{headOffice.address}</span>
                </dd>
              </div>
              <div>
                <dt className="meta text-faint">{pick(LOCATION.email, locale)}</dt>
                <dd className="mt-1.5">
                  <a
                    href={`mailto:${email}`}
                    className="flex items-center gap-2.5 text-[0.9375rem] underline decoration-rule underline-offset-4 hover:text-clay"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-clay" strokeWidth={1.5} />
                    {email}
                  </a>
                </dd>
              </div>
            </dl>

            <div className="mt-8 border-t border-rule pt-7">
              <p className="meta text-faint">{pick(LOCATION.reservations, locale)}</p>
              <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
                {hotlines.map((number) => (
                  <li key={number}>
                    <a
                      href={telHref(number)}
                      className="num inline-flex items-center gap-2 text-[0.9375rem] hover:text-clay"
                    >
                      <Phone className="h-3.5 w-3.5 text-clay" strokeWidth={1.6} />
                      {prettyPhone(number)}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="caption mt-4 text-faint">{pick(LOCATION.hours, locale)}</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative overflow-hidden border border-rule bg-raised">
              <iframe
                title={pick(LOCATION.mapTitle, locale)}
                src={mapSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="aspect-[4/3] w-full md:aspect-[16/11]"
              />
            </div>
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="link-quiet mt-4 text-[0.875rem]"
            >
              {pick(LOCATION.directions, locale)}
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
