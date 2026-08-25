"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getTreatmentPricing } from "@/lib/pricing";
import { Amount, OfferPill } from "./aed";
import {
  CATEGORIES,
  TREATMENT_LIST,
  bookHref,
  helpsLine,
  shortDowntime,
  treatmentHref,
  type Category,
  type Treatment,
} from "@/lib/aesthetics-data";

/**
 * The treatment menu and its category filter.
 *
 * The default ("All") view is what renders on the server, so the whole
 * catalogue is in the static HTML and every treatment link is crawlable. A
 * `?cat=` in the URL is applied after hydration and mirrored back on each
 * change, which keeps a filtered view shareable without making the page
 * dynamic.
 */
export function TreatmentMenu() {
  const [category, setCategory] = useState<Category>("All");

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("cat");
    if (requested && (CATEGORIES as string[]).includes(requested)) {
      setCategory(requested as Category);
    }
  }, []);

  function choose(next: Category) {
    setCategory(next);

    const params = new URLSearchParams(window.location.search);
    if (next === "All") params.delete("cat");
    else params.set("cat", next);

    const query = params.toString();
    window.history.replaceState(
      null,
      "",
      `${window.location.pathname}${query ? `?${query}` : ""}${window.location.hash}`,
    );
  }

  const shown = TREATMENT_LIST.filter(
    (treatment) => category === "All" || treatment.category === category,
  );

  return (
    <>
      <div
        className="cat-tabs"
        role="group"
        aria-label="Filter treatments by category"
      >
        {CATEGORIES.map((name) => (
          <button
            key={name}
            type="button"
            className="cat-tab"
            aria-pressed={category === name}
            onClick={() => choose(name)}
          >
            {name.toUpperCase()}
          </button>
        ))}
      </div>

      <div className="treatment-grid" aria-live="polite">
        {shown.length ? (
          shown.map((treatment) => (
            <TreatmentCard key={treatment.slug} treatment={treatment} />
          ))
        ) : (
          <p className="treatment-empty">
            Nothing in this category yet — try &ldquo;All&rdquo;, or ask us on
            WhatsApp.
          </p>
        )}
      </div>
    </>
  );
}

function TreatmentCard({ treatment }: { treatment: Treatment }) {
  // Prices come from lib/pricing.ts; a treatment with none simply shows none.
  const pricing = getTreatmentPricing(treatment.slug);

  return (
    <article className="t-card">
      <div className="t-card__top" aria-hidden="true" />
      <div className="t-card__body">
        <div className="t-card__meta">
          <span className="t-card__name">{treatment.name.toUpperCase()}</span>
          <span className="pill-blue">{treatment.category}</span>
        </div>
        <h3 className="t-card__hook">&ldquo;{treatment.hook}&rdquo;</h3>
        <p className="t-card__desc">
          {treatment.tagline}. Helps with {helpsLine(treatment)}.
        </p>
        <p className="t-card__facts">
          <span>&#9201; {treatment.time}</span>
          <i aria-hidden="true">·</i>
          <span>{shortDowntime(treatment).toLowerCase()}</span>
        </p>
        {pricing && (
          <div className="t-card__price">
            <span className="t-card__from">
              <span className="t-card__from-label">FROM</span>
              <Amount value={pricing.from} className="t-card__amount" />
              <span className="t-card__unit">{pricing.unit}</span>
            </span>
            {pricing.offer && <OfferPill offer={pricing.offer} />}
          </div>
        )}
        <div className={`t-card__foot${pricing ? " t-card__foot--priced" : ""}`}>
          <Link className="t-card__learn" href={treatmentHref(treatment.slug)}>
            LEARN MORE
            <span className="visually-hidden"> about {treatment.name}</span>
          </Link>
          <Link
            className="btn btn--primary btn--sm"
            href={bookHref(treatment.name)}
          >
            Book<span className="visually-hidden"> {treatment.name}</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
