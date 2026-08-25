"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CONCERNS, getTreatment, treatmentHref } from "@/lib/aesthetics-data";

/**
 * "Browse by what's bothering you" — the plain-language route in for people who
 * do not know the treatment names. Independent of the category filter above it;
 * clicking the active chip clears it.
 */
export function ConcernBrowser() {
  const [concern, setConcern] = useState<string | null>(null);

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get(
      "concern",
    );
    if (requested && CONCERNS.some((c) => c.name === requested)) {
      setConcern(requested);
    }
  }, []);

  function choose(name: string) {
    const next = concern === name ? null : name;
    setConcern(next);

    const params = new URLSearchParams(window.location.search);
    if (next) params.set("concern", next);
    else params.delete("concern");

    const query = params.toString();
    window.history.replaceState(
      null,
      "",
      `${window.location.pathname}${query ? `?${query}` : ""}${window.location.hash}`,
    );
  }

  const active = CONCERNS.find((c) => c.name === concern);
  // A concern lists slugs by hand, so guard against one that no longer exists.
  const matches = active
    ? active.slugs.map(getTreatment).filter((t) => t !== undefined)
    : [];

  return (
    <>
      <div className="concern-chips">
        {CONCERNS.map((c) => (
          <button
            key={c.name}
            type="button"
            className="concern-chip"
            aria-pressed={concern === c.name}
            onClick={() => choose(c.name)}
          >
            {c.name}
          </button>
        ))}
      </div>

      <div className="concern-results" aria-live="polite">
        {active ? (
          matches.map((treatment) => (
            <Link
              key={treatment.slug}
              className="concern-result"
              href={treatmentHref(treatment.slug)}
            >
              <span className="concern-result__text">
                <span className="concern-result__name">{treatment.name}</span>
                <span className="concern-result__tagline">
                  {treatment.tagline}
                </span>
              </span>
              <span className="concern-result__arrow" aria-hidden="true">
                &rarr;
              </span>
            </Link>
          ))
        ) : (
          <p className="concern-hint">
            Pick what&apos;s bothering you and we&apos;ll show the treatments
            worth discussing.
          </p>
        )}
      </div>
    </>
  );
}
