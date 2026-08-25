/**
 * ============================================================================
 *  THE PRICE LIST — the single source of truth for every price on the site.
 * ============================================================================
 *
 * Change a number here and it changes everywhere it is shown. Nothing else in
 * the codebase may hard-code a price.
 *
 * Where these numbers surface today:
 *
 *   CONSULTATION_FEES  → /appointments/book  doctor cards + booking summary
 *                      → /doctors            card badge
 *                      → /doctors/[name]     profile badge
 *
 *   TREATMENT_PRICING  → /aesthetics             "FROM" line on each card
 *                      → /aesthetics             offer pill on each card
 *                      → /aesthetics/[slug]      "PRICE FROM" stat
 *                      → /aesthetics/[slug]      the Pricing table
 *                      → /aesthetics/[slug]      "FROM" line in the booking rail
 *
 * Two rules keep those surfaces honest:
 *
 *   1. `from` is DERIVED from the cheapest item unless you override it, so the
 *      headline price can never drift away from the table under it.
 *   2. The offer pill is DERIVED from whichever item is discounted, so a card
 *      cannot advertise an offer the table does not contain.
 *
 * Prices are display values only. They are never sent to Unite EMR — the
 * booking payload carries no price field.
 */

/** One row of a treatment's price table. */
export interface PriceItem {
  /** e.g. "Single session", "Course of 3", "Full face" */
  label: string;
  /** Optional second line, e.g. "Recommended course — save AED 300" */
  detail?: string;
  /** Price in AED. */
  price: number;
  /** Pre-offer price, shown struck through beside `price`. */
  was?: number;
  /** Marks the row with a "BEST VALUE" badge. One per treatment. */
  best?: boolean;
  /**
   * How many sessions this row buys. Optional, and never displayed — it lets
   * the guard rails check that a course actually costs less per session than
   * buying singles, which is the whole promise of a course.
   */
  sessions?: number;
}

export interface TreatmentPricing {
  /** Shown after the headline figure: "per session", "per area", "per course". */
  unit: string;
  /** The price table, in the order you want it displayed. At least one row. */
  items: PriceItem[];
  /** Optional sentence above the standard disclaimer, e.g. consultation policy. */
  consultNote?: string;
  /** Override the headline figure. Leave unset to use the cheapest item. */
  from?: number;
  /** Override the card's offer pill. Leave unset to derive it from `was`. */
  offer?: string;
}

/* --------------------------------------------------------------------------
   1. Consultation fees, by doctor
   -------------------------------------------------------------------------- */

export interface ConsultationFee {
  /** AED. 0 renders as "FREE". */
  fee: number;
  /** Pre-offer fee, struck through beside the current one. */
  originalFee?: number;
}

/**
 * Keyed by the canonical doctor name in lib/doctors-catalogue.ts. A doctor with
 * no entry simply shows no fee — nothing breaks.
 */
export const CONSULTATION_FEES: Record<string, ConsultationFee> = {
  // Dental consultation is free (Pricings.md → Consults & Eligibility).
  "Dr. Rabiya Zafar": { fee: 0 },
  // NOTE: Pricings.md prices a GP consultation at AED 70; the booking design
  // supplied for this doctor showed AED 79. 79 is kept — confirm which is live.
  "Dr. Sanobar Khan": { fee: 79, originalFee: 130 },
  // Obs & Gynae consultation includes a free ultrasound.
  "Dr. Rasheeda J. Bhavnagarwala": { fee: 150, originalFee: 250 },
  "Dr. Dipa Rajiv Sangole": { fee: 150, originalFee: 250 },
  "Dr. Amani Elshikh": { fee: 70, originalFee: 130 },
  "Dr. Rabia Umar": { fee: 70, originalFee: 130 },
  // Weight-management consultation — waived when a programme is booked.
  "Dr. Mehak Muhammad Hanif": { fee: 99, originalFee: 200 },
  // Specialist dermatology — a paid consultation, never described as free.
  "Dr. Shima Elamin": { fee: 99 },
  // Rhea Espiritu (laser therapist) has no consultation fee: laser is priced
  // per area, so no entry here — her cards simply show no fee.
};

/* --------------------------------------------------------------------------
   2. Aesthetic treatment prices, by treatment slug
   -------------------------------------------------------------------------- */

/**
 * Keyed by the slug in lib/aesthetics-data.ts (profhilo, botox, fillers,
 * laser-hair-removal, rf-microneedling, hydrafacial, mesotherapy, jalupro,
 * iv-revitalife, weight-loss).
 *
 * A treatment with no entry here hides every price element on its card and
 * page — no empty "FROM", no blank table. That is the current state: the
 * clinic's aesthetic price list has not been supplied yet.
 *
 * To publish prices for a treatment, add a block like this one:
 *
 *   botox: {
 *     unit: "per area",
 *     consultNote: "The consultation fee is redeemable against treatment.",
 *     items: [
 *       { label: "One area", price: 650 },
 *       { label: "Two areas", price: 1100, was: 1300 },
 *       { label: "Three areas", detail: "Forehead, frown and crow's feet",
 *         price: 1500, was: 1950, best: true },
 *     ],
 *   },
 *
 * That single block fills the card's "FROM AED 650 per area", a "Save AED 450"
 * pill,
 * the "PRICE FROM" stat, the three-row table and the booking rail.
 */
/**
 * Every aesthetic treatment includes a free consultation with the skin
 * specialist (Pricings.md → Consults & Eligibility, `aesthetics_consult`).
 * Kept as a constant so the wording is edited once, not ten times.
 */
const AESTHETIC_CONSULT_NOTE =
  "Includes a free consultation with the skin specialist, who advises on " +
  "suitability before any treatment.";

export const TREATMENT_PRICING: Record<string, TreatmentPricing> = {
  /* Featured offer price — Pricings.md says to lead with 899 for Profhilo and
     let the doctor advise on formulation. */
  profhilo: {
    unit: "per session",
    consultNote: AESTHETIC_CONSULT_NOTE,
    items: [
      { label: "Single session", price: 699, sessions: 1 },
      {
        label: "Course of 6",
        detail: "The usual plan for a full course",
        price: 3775,
        sessions: 6,
        best: true,
      },
    ],
  },

  /* Featured offer price — lead with 749; Classic / Superhydro / Young Adults
     are formulations the specialist chooses at the consultation. */
  jalupro: {
    unit: "per session",
    consultNote: AESTHETIC_CONSULT_NOTE,
    items: [
      { label: "Single session", price: 749, sessions: 1 },
      { label: "Course of 6", price: 3820, sessions: 6, best: true },
    ],
  },

  mesotherapy: {
    unit: "per session",
    consultNote: AESTHETIC_CONSULT_NOTE,
    items: [
      {
        label: "Mesotherapy + Dermapen",
        detail: "For acne, brightening or melasma",
        price: 399,
        best: true,
      },
      { label: "PDRN mesotherapy", price: 450 },
    ],
  },

  botox: {
    unit: "per area",
    consultNote: AESTHETIC_CONSULT_NOTE,
    items: [
      { label: "Crow's feet", price: 149 },
      { label: "Frown lines", price: 199 },
      { label: "Chin", price: 199 },
      { label: "Forehead lines", price: 249 },
      { label: "Jawline", price: 249 },
      { label: "Mouth area", price: 249 },
      {
        label: "Upper face",
        detail: "Forehead, frown lines and crow's feet together",
        price: 499,
        best: true,
      },
      { label: "Lower face", price: 499 },
    ],
  },

  fillers: {
    unit: "per 1 ml",
    consultNote: AESTHETIC_CONSULT_NOTE,
    items: [
      { label: "Lip filler — 1 ml", price: 599 },
      { label: "Jawline filler — 1 ml", price: 599 },
      { label: "Jawline filler — 3 ml", price: 1647 },
      {
        label: "Filler + Botox + skin booster",
        detail: "1 ml filler, 1 ml Botox and a skin booster together",
        price: 999,
        best: true,
      },
    ],
  },

  "iv-revitalife": {
    unit: "per session",
    items: [
      {
        label: "Vitamin booster shot",
        detail: "Vitamin D3, Vitamin C, B Complex, Biotin, NAC, Iron or CoQ10",
        price: 139,
      },
      {
        label: "Express boost — 10 ml",
        detail: "Immune or energy",
        price: 299,
      },
      {
        label: "Hydration relief — 25 ml",
        detail: "Rehydration after travel or a heavy night",
        price: 319,
      },
      {
        label: "Signature drip — 50 ml",
        detail:
          "Immune, energy, glow, hair, iron, detox, female balance and more",
        price: 399,
        best: true,
      },
      {
        label: "NAD+ — 100 mg",
        detail: "250 mg AED 429 · 500 mg AED 679",
        price: 229,
      },
      { label: "Gut support — 50 ml", price: 600 },
      { label: "Wellness for VIP — 50 ml", price: 1300 },
    ],
  },

  /* Laser is priced per area at 1 / 3 / 6 sessions. The table below is the
     common areas; the full area list is quoted at the clinic. */
  "laser-hair-removal": {
    unit: "per session",
    consultNote:
      "Prices are per area. Every area is also available as a 3- or 6-session " +
      "course — ask us for the full list.",
    items: [
      {
        label: "Upper lip, chin or cheeks",
        detail: "3 sessions AED 135 · 6 sessions AED 270",
        price: 50,
      },
      {
        label: "Underarms",
        detail: "3 sessions AED 176 · 6 sessions AED 351",
        price: 65,
      },
      {
        label: "Bikini line",
        detail: "3 sessions AED 259 · 6 sessions AED 518",
        price: 96,
      },
      {
        label: "Full face",
        detail: "3 sessions AED 297 · 6 sessions AED 594",
        price: 110,
      },
      {
        label: "Half legs",
        detail: "3 sessions AED 324 · 6 sessions AED 648",
        price: 120,
      },
      {
        label: "Full legs",
        detail: "3 sessions AED 432 · 6 sessions AED 864",
        price: 160,
      },
      {
        label: "Full body — female, without front and back",
        detail: "3 sessions AED 537 · 6 sessions AED 1,074",
        price: 199,
        best: true,
      },
      {
        label: "Full body — female, with front and back",
        detail: "3 sessions AED 618 · 6 sessions AED 1,236",
        price: 229,
      },
      {
        label: "Full body — male, without front and back",
        detail: "3 sessions AED 618 · 6 sessions AED 1,236",
        price: 229,
      },
      {
        label: "Full body — male, with front and back",
        detail: "3 sessions AED 861 · 6 sessions AED 1,722",
        price: 319,
      },
    ],
  },

  "rf-microneedling": {
    unit: "per session",
    consultNote: AESTHETIC_CONSULT_NOTE,
    items: [
      { label: "RF microneedling", price: 250 },
      { label: "Dermapen microneedling", price: 299 },
      { label: "RF microneedling + PRP", price: 420 },
      {
        label: "HydraFacial + RF",
        detail: "For acne, melasma or whitening",
        price: 550,
      },
      {
        label: "RF microneedling + PRP + HydraFacial",
        price: 650,
        best: true,
      },
    ],
  },

  hydrafacial: {
    unit: "per session",
    consultNote: AESTHETIC_CONSULT_NOTE,
    items: [
      { label: "Basic HydraFacial", price: 99 },
      { label: "Advanced HydraFacial", price: 299 },
      { label: "Basic + Dermapen facial", price: 349 },
      { label: "HydraFacial + Dermapen", price: 499 },
      { label: "Korean glass skin HydraFacial", price: 550 },
      {
        label: "HydraFacial + RF",
        detail: "For acne, melasma or whitening",
        price: 550,
        best: true,
      },
    ],
  },

  /* Programme prices only. The medication-inclusive starter packs are
     deliberately NOT published: naming or pricing prescription medicines in
     public marketing is prohibited (UAE Federal Law No. 8 of 2019 / DHA
     advertising rules), which Pricings.md states as well. Those are quoted by
     the specialist at the consultation. */
  "weight-loss": {
    unit: "per 90-day programme",
    consultNote:
      "The AED 99 specialist consultation is waived when you book a programme.",
    items: [
      {
        label: "Basic — structured start",
        detail: "Consultation, essential blood panel and a structured plan",
        price: 399,
      },
      {
        label: "Complete — most popular",
        detail: "Everything in Basic, plus three follow-up reviews",
        price: 699,
        best: true,
      },
      {
        label: "Premium — closer monitoring",
        detail:
          "Everything in Complete, plus four reviews and closer monitoring",
        price: 999,
      },
    ],
  },

  /* Scalp courses. The pill is set explicitly here: the headline course is the
     point of the card, which reads better than the derived "Save AED …". */
  "prp-hair-restoration": {
    unit: "per session",
    offer: "4 sessions · AED 650",
    consultNote: AESTHETIC_CONSULT_NOTE,
    items: [
      { label: "Hair PRP — 1 session", price: 199, sessions: 1 },
      {
        label: "Hair PRP — 4 sessions",
        detail: "Current offer price",
        price: 650,
        sessions: 4,
        best: true,
      },
      { label: "Hair PRP — 6 sessions", price: 921, sessions: 6 },
      { label: "Hair PRP + Mesotherapy — 4 sessions", price: 999 },
    ],
  },

  "hair-mesotherapy": {
    unit: "per session",
    offer: "4 sessions + PRP · AED 999",
    consultNote: AESTHETIC_CONSULT_NOTE,
    items: [
      { label: "PRP + Mesotherapy — 1 session", price: 399, sessions: 1 },
      {
        label: "Hair PRP + Mesotherapy — 4 sessions",
        detail: "Combined plan",
        price: 999,
        best: true,
      },
    ],
  },
};

/* --------------------------------------------------------------------------
   3. Anchor ("was") pricing
   -------------------------------------------------------------------------- */

/**
 * The strike-through figure shown beside a price.
 *
 * House rule: an anchor sits 30–50% above what the patient pays. Rather than
 * multiplying by a flat percentage — which produces prices like AED 278.60 —
 * the anchor is the roundest number that lands inside that band, so it reads
 * like a real price list (AED 199 anchors at 275, not 278.60).
 *
 * An `was` written by hand on an item always wins; this only fills the gaps.
 *
 * ⚠ Compliance: under UAE consumer-protection rules a struck-through price has
 * to be one the clinic genuinely charges or charged. Treat these as the
 * standard (non-offer) rate and make sure the clinic's own list agrees.
 */
const ANCHOR_MIN = 1.3;
const ANCHOR_MAX = 1.5;

/** Steps tried largest-first, so the roundest number that fits wins. */
const ANCHOR_STEPS = [500, 250, 100, 50, 25, 10, 5, 1];

export function deriveAnchor(price: number): number | undefined {
  if (!(price > 0)) return undefined;

  const min = price * ANCHOR_MIN;
  const max = price * ANCHOR_MAX;
  const target = price * ((ANCHOR_MIN + ANCHOR_MAX) / 2);

  for (const step of ANCHOR_STEPS) {
    const candidate = Math.round(target / step) * step;
    if (candidate >= min && candidate <= max && candidate > price) {
      return candidate;
    }
  }

  return Math.round(target);
}

/* --------------------------------------------------------------------------
   4. Helpers — the only way the UI should read the numbers above
   -------------------------------------------------------------------------- */

/** 1200 → "1,200". The dirham symbol is drawn by the <Aed> component. */
export function formatAmount(amount: number): string {
  return new Intl.NumberFormat("en-AE").format(amount);
}

/** Consultation fee as text: 0 → "FREE", 150 → "AED 150", unknown → null. */
export function formatFee(fee?: number | null): string | null {
  if (fee === null || fee === undefined) return null;
  return fee === 0 ? "FREE" : `AED ${formatAmount(fee)}`;
}

export function getConsultationFee(
  doctorName?: string | null,
): ConsultationFee | null {
  if (!doctorName) return null;

  const entry = CONSULTATION_FEES[doctorName];
  if (!entry) return null;

  // A free consultation has nothing to anchor against.
  return {
    ...entry,
    originalFee: entry.originalFee ?? deriveAnchor(entry.fee),
  };
}

/** A treatment's pricing with `from` and `offer` resolved, or null if unpriced. */
export interface ResolvedPricing extends Omit<
  TreatmentPricing,
  "from" | "offer"
> {
  from: number;
  /** The card's offer pill, or null when nothing in the table is discounted. */
  offer: string | null;
}

export function getTreatmentPricing(slug: string): ResolvedPricing | null {
  const pricing = TREATMENT_PRICING[slug];
  if (!pricing || !pricing.items?.length) return null;

  // Every row is shown against an anchor; a hand-written `was` is left alone.
  const items = pricing.items.map((item) => ({
    ...item,
    was: item.was ?? deriveAnchor(item.price),
  }));

  const from = pricing.from ?? Math.min(...items.map((i) => i.price));

  // The card advertises an offer only when the table actually contains one.
  //
  // It states the saving rather than a price: the discounted row is often the
  // course, not the cheapest single session, so "Offer AED 3,200" beside
  // "FROM AED 1,800" would read as a contradiction. "Save AED 400" is true
  // whichever row carries the discount. Set `offer` to override the wording.
  let offer = pricing.offer ?? null;
  if (!offer) {
    const biggestSaving = items
      .filter((item) => typeof item.was === "number" && item.was > item.price)
      .map((item) => (item.was as number) - item.price)
      .sort((a, b) => b - a)[0];
    if (biggestSaving) offer = `Save AED ${formatAmount(biggestSaving)}`;
  }

  return { ...pricing, items, from, offer };
}

export function hasTreatmentPricing(slug: string): boolean {
  return getTreatmentPricing(slug) !== null;
}

/* --------------------------------------------------------------------------
   5. Guard rails — a bad edit fails loudly in development, never silently
   -------------------------------------------------------------------------- */

if (process.env.NODE_ENV !== "production") {
  for (const [slug, pricing] of Object.entries(TREATMENT_PRICING)) {
    const where = `TREATMENT_PRICING["${slug}"]`;

    if (!pricing.items?.length) {
      console.error(`${where} has no items — remove the entry or add a row.`);
      continue;
    }
    if (!pricing.unit) {
      console.error(
        `${where} is missing \`unit\` ("per session", "per area"…).`,
      );
    }

    pricing.items.forEach((item, index) => {
      const row = `${where}.items[${index}] ("${item.label}")`;
      if (!(item.price >= 0)) console.error(`${row} has an invalid price.`);
      if (item.was !== undefined && item.was <= item.price) {
        console.error(
          `${row} has was=${item.was} which is not above price=${item.price} — ` +
            `a struck-through price must be higher, or drop \`was\`.`,
        );
      }
    });

    if (pricing.items.filter((item) => item.best).length > 1) {
      console.error(`${where} marks more than one row as \`best\`.`);
    }

    const labels = pricing.items.map((item) => item.label);
    const duplicates = labels.filter(
      (label, index) => labels.indexOf(label) !== index,
    );
    if (duplicates.length) {
      console.error(
        `${where} repeats the row label(s) ${[...new Set(duplicates)]
          .map((label) => `"${label}"`)
          .join(", ")} — give each row a distinct label so the table reads ` +
          `clearly and its React keys stay unique.`,
      );
    }

    const single = pricing.items.find((item) => item.sessions === 1);
    if (single) {
      for (const item of pricing.items) {
        if (!item.sessions || item.sessions <= 1) continue;
        const perSession = item.price / item.sessions;
        if (perSession >= single.price) {
          console.error(
            `${where} row "${item.label}" works out at AED ${Math.round(
              perSession,
            )} per session, which is not below the single-session price of ` +
              `AED ${single.price} — the course costs more than buying singles.`,
          );
        }
      }
    }

    const cheapest = Math.min(...pricing.items.map((i) => i.price));
    if (pricing.from !== undefined && pricing.from > cheapest) {
      console.error(
        `${where}.from (${pricing.from}) is above the cheapest row (${cheapest}) — ` +
          `the headline would overstate the price. Remove \`from\` to derive it.`,
      );
    }
  }

  for (const [name, entry] of Object.entries(CONSULTATION_FEES)) {
    if (entry.originalFee !== undefined && entry.originalFee <= entry.fee) {
      console.error(
        `CONSULTATION_FEES["${name}"] has originalFee=${entry.originalFee} which ` +
          `is not above fee=${entry.fee}.`,
      );
    }
  }
}
