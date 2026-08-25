import Link from "next/link";
import { ArrowRight, Clock, ShieldCheck, Stethoscope } from "lucide-react";
import {
  TREATMENTS,
  bookHref,
  shortDowntime,
  treatmentHref,
} from "@/lib/aesthetics-data";

/**
 * Homepage entry point into the Smart Aesthetics section.
 *
 * The cards read from the same catalogue as /aesthetics, so a treatment that is
 * renamed or retired there never leaves a stale card here.
 */
const FEATURED = [
  "profhilo",
  "botox",
  "fillers",
  "laser-hair-removal",
  "rf-microneedling",
  "hydrafacial",
]
  .map((slug) => TREATMENTS[slug])
  .filter(Boolean);

export function AestheticsHighlight() {
  return (
    <section className="w-full py-12 md:py-16 bg-[#081c4e] text-white">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-[#fb8a9b]">
            Smart Aesthetics
          </div>
          <div className="space-y-2">
            {/* globals.css colours headings on the element selector, so white
                has to be set on the heading itself rather than inherited. */}
            <h2 className="text-3xl font-bold tracking-tighter text-white sm:text-4xl md:text-5xl">
              Aesthetic care, led by doctors
            </h2>
            <p className="mx-auto max-w-[700px] text-blue-100 md:text-xl">
              Profhilo, Botox, dermal fillers, laser and skin health — assessed
              by a DHA-licensed doctor before anything is recommended.
            </p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED.map((treatment) => (
            <Link
              key={treatment.slug}
              href={treatmentHref(treatment.slug)}
              className="group flex flex-col gap-2 rounded-xl border border-white/20 bg-white/[0.07] p-5 transition-colors hover:bg-white/[0.14]"
            >
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#fb8a9b]">
                {treatment.category}
              </span>
              <span className="text-lg font-bold">{treatment.name}</span>
              <span className="text-sm leading-relaxed text-blue-100">
                {treatment.tagline}
              </span>
              <span className="mt-2 flex items-center gap-2 text-xs font-semibold text-blue-200">
                <Clock className="h-3.5 w-3.5" />
                {treatment.time}
                <span aria-hidden="true">·</span>
                {shortDowntime(treatment).toLowerCase()} downtime
              </span>
              <span className="mt-2 flex items-center gap-1 text-sm font-bold text-white">
                Learn more
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-center gap-6">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm font-medium text-blue-100">
            <span className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#fb7185]" />
              DHA-licensed doctors
            </span>
            <span className="flex items-center gap-2">
              <Stethoscope className="h-4 w-4 text-[#fb7185]" />
              Consultation before every plan
            </span>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/aesthetics"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-br from-[#f43f5e] to-[#be123c] px-8 py-3.5 text-base font-bold text-white shadow-lg shadow-rose-900/40 transition-transform hover:-translate-y-0.5"
            >
              Explore Smart Aesthetics
            </Link>
            <Link
              href={bookHref()}
              className="inline-flex items-center justify-center rounded-full border-2 border-white/70 px-8 py-3.5 text-base font-semibold text-white transition-colors hover:bg-white/15"
            >
              Book a consultation
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
