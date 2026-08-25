/**
 * The SEO view of the clinic's services.
 *
 * This module deliberately owns *only* what is purely an SEO concern —
 * `seoTitle`, `metaDescription`, `keywords` and `lastUpdated`. Everything a
 * patient could also read on the page (name, category, descriptions, price,
 * duration, FAQs, related services) is derived at module load from the
 * existing sources of truth:
 *
 *   lib/aesthetics-data.ts  content, FAQs, session time, related treatments
 *   lib/pricing.ts          prices
 *   lib/machines.ts         the device a treatment is delivered on
 *   lib/packages.ts         the health check and lab panel bundles
 *
 * That is the whole point: a price shown on the page, a price in the Offer
 * schema and a price in the sitemap-driven audit can never disagree, because
 * there is only one of them. Adding a treatment to the catalogue and an SEO
 * entry here is all that is needed for it to appear in metadata, JSON-LD, the
 * sitemap and the GSC audit. Packages carry their own SEO fields in
 * lib/packages.ts and are mapped in below, so the audit covers all
 * twenty-four pages rather than treating twelve of them as unknown traffic.
 *
 * Content rules for every string authored here (DHA advertising code):
 *   - UK English.
 *   - No guarantees of outcome, no "best/#1/leading" superlatives.
 *   - No before/after promises. Price "from" only, never "cheapest".
 */

import {
  TREATMENT_LIST,
  getTreatment,
  type Treatment,
} from "@/lib/aesthetics-data";
import { getTreatmentPricing } from "@/lib/pricing";
import { machineForTreatment } from "@/lib/machines";
import {
  ALL_PACKAGES,
  packageFaqs,
  packageHref,
  packageMetaDescription,
  packageSeoTitle,
  type ClinicPackage,
} from "@/lib/packages";

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface Service {
  slug: string;
  name: string;
  category: string;
  seoTitle: string;
  /** Max 155 characters — enforced by the dev-time check at the end of this file. */
  metaDescription: string;
  keywords: string[];
  shortDescription: string;
  longDescription: string;
  /** Lowest advertised price in AED, or null when we do not publish one. */
  priceAED: number | null;
  /** The unit that price is per ("per session", "per area"). */
  priceUnit: string | null;
  /** Session length; null for packages, which are booked rather than timed. */
  duration: string | null;
  faqs: ServiceFaq[];
  relatedServices: string[];
  /** ISO date. Feeds sitemap lastModified. */
  lastUpdated: string;
  /** Route, always rooted. */
  path: string;
}

/** The SEO fields, which have no home in the clinical catalogue. */
interface ServiceSeo {
  seoTitle: string;
  metaDescription: string;
  keywords: string[];
  lastUpdated: string;
}

/**
 * Hand-written per treatment. Targets Dubai/Deira intent — the searches that
 * actually convert here are "<treatment> dubai price", "<treatment> deira" and
 * "<treatment> near me".
 */
const SERVICE_SEO: Record<string, ServiceSeo> = {
  profhilo: {
    seoTitle: "Profhilo in Dubai | Skin Booster in Deira",
    metaDescription:
      "Profhilo skin booster in Deira, Dubai. Two sessions a month apart for hydration and skin quality, given by DHA-licensed doctors.",
    keywords: [
      "profhilo dubai",
      "profhilo dubai price",
      "profhilo deira",
      "skin booster dubai",
      "profhilo injection near me",
    ],
    lastUpdated: "2026-08-25",
  },
  jalupro: {
    seoTitle: "Jalupro in Dubai | Amino Acid Skin Booster, Deira",
    metaDescription:
      "Jalupro amino acid skin booster in Deira, Dubai — for crêpey texture, under-eye hollows and tired skin. DHA-licensed doctors, consultation first.",
    keywords: [
      "jalupro dubai",
      "jalupro dubai price",
      "jalupro deira",
      "amino acid skin booster dubai",
      "under eye treatment dubai",
    ],
    lastUpdated: "2026-08-25",
  },
  mesotherapy: {
    seoTitle: "Mesotherapy in Dubai | Skin Mesotherapy, Deira",
    metaDescription:
      "Facial mesotherapy in Deira, Dubai — micro-injections of vitamins and hyaluronic acid for dull, dehydrated skin. DHA-licensed doctors, consultation first.",
    keywords: [
      "mesotherapy dubai",
      "mesotherapy dubai price",
      "mesotherapy deira",
      "skin mesotherapy near me",
      "vitamin injection face dubai",
    ],
    lastUpdated: "2026-08-25",
  },
  botox: {
    seoTitle: "Botox in Dubai | Anti-Wrinkle Injections, Deira",
    metaDescription:
      "Botox anti-wrinkle injections in Deira, Dubai. Doctor-assessed dosing for forehead, frown and crow's feet lines. DHA-licensed.",
    keywords: [
      "botox dubai",
      "botox dubai price",
      "botox deira",
      "anti wrinkle injections dubai",
      "botox near me dubai",
    ],
    lastUpdated: "2026-08-25",
  },
  fillers: {
    seoTitle: "Dermal Fillers in Dubai | Lip & Cheek Filler, Deira",
    metaDescription:
      "Dermal fillers in Deira, Dubai — lips, cheeks, chin and jawline. Hyaluronic acid, dissolvable, placed by DHA-licensed doctors after a consultation.",
    keywords: [
      "dermal fillers dubai",
      "lip filler dubai price",
      "fillers deira",
      "cheek filler dubai",
      "jawline filler dubai",
    ],
    lastUpdated: "2026-08-25",
  },
  "iv-revitalife": {
    seoTitle: "IV Drip Therapy in Dubai | Revitalife IV, Deira",
    metaDescription:
      "Revitalife IV drip therapy in Deira, Dubai — hydration, vitamins and minerals given under medical supervision. DHA-licensed doctors, consultation first.",
    keywords: [
      "iv drip dubai",
      "iv therapy dubai price",
      "iv drip deira",
      "vitamin drip dubai",
      "iv hydration near me dubai",
    ],
    lastUpdated: "2026-08-25",
  },
  "laser-hair-removal": {
    seoTitle: "Laser Hair Removal in Dubai | Candela Laser, Deira",
    metaDescription:
      "Laser hair removal in Deira, Dubai on the Candela GentleMax Pro. Settings matched to your skin tone, with a patch test first.",
    keywords: [
      "laser hair removal dubai",
      "laser hair removal dubai price",
      "laser hair removal deira",
      "candela gentlemax pro dubai",
      "laser hair removal near me dubai",
    ],
    lastUpdated: "2026-08-25",
  },
  "rf-microneedling": {
    seoTitle: "RF Microneedling in Dubai | Acne Scar Treatment, Deira",
    metaDescription:
      "RF microneedling in Deira, Dubai for acne scarring, pores and skin laxity. Needle depth set per zone by DHA-licensed doctors.",
    keywords: [
      "rf microneedling dubai",
      "rf microneedling dubai price",
      "microneedling deira",
      "acne scar treatment dubai",
      "skin tightening dubai",
    ],
    lastUpdated: "2026-08-25",
  },
  hydrafacial: {
    seoTitle: "HydraFacial in Dubai | Smart AI HydraFacial, Deira",
    metaDescription:
      "HydraFacial in Deira, Dubai on the AI-guided Alix platform — cleanse, extract and hydrate in one session, with no downtime.",
    keywords: [
      "hydrafacial dubai",
      "hydrafacial dubai price",
      "hydrafacial deira",
      "ai hydrafacial dubai",
      "hydrafacial near me dubai",
    ],
    lastUpdated: "2026-08-25",
  },
  "weight-loss": {
    seoTitle: "Medical Weight Loss in Dubai | Doctor-Led Plans, Deira",
    metaDescription:
      "Doctor-led medical weight loss in Deira, Dubai. Assessment, bloodwork and a plan reviewed by DHA-licensed doctors. Consultation before any prescription.",
    keywords: [
      "medical weight loss dubai",
      "weight loss clinic deira",
      "weight loss injections dubai",
      "obesity treatment dubai",
      "weight loss doctor dubai",
    ],
    lastUpdated: "2026-08-25",
  },
  "prp-hair-restoration": {
    seoTitle: "PRP Hair Treatment in Dubai | Hair Loss Clinic, Deira",
    metaDescription:
      "PRP for hair loss in Deira, Dubai — your own platelets injected into the scalp after a doctor identifies the cause of the shedding. DHA-licensed.",
    keywords: [
      "prp hair treatment dubai",
      "prp hair dubai price",
      "hair loss treatment deira",
      "prp scalp injection dubai",
      "hair loss doctor dubai",
    ],
    lastUpdated: "2026-08-25",
  },
  "hair-mesotherapy": {
    seoTitle: "Hair Mesotherapy in Dubai | Scalp Injections, Deira",
    metaDescription:
      "Hair mesotherapy in Deira, Dubai — micro-injections of vitamins and peptides into the scalp for thinning hair. DHA-licensed doctors, consultation first.",
    keywords: [
      "hair mesotherapy dubai",
      "hair mesotherapy price dubai",
      "scalp mesotherapy deira",
      "hair thinning treatment dubai",
      "hair vitamin injection dubai",
    ],
    lastUpdated: "2026-08-25",
  },
};

const META_DESCRIPTION_LIMIT = 155;

/**
 * "From AED 99." appended to a description when the price is known and there
 * is room for it inside the limit.
 *
 * Derived rather than written into the strings above on purpose: a price typed
 * into a meta description is a second copy that silently goes stale the day
 * lib/pricing.ts changes, and a wrong price in a search result is worse than
 * no price at all.
 */
function withPrice(description: string, price: number | null): string {
  if (price === null) return description;

  const suffix = ` From AED ${price.toLocaleString("en-AE")}.`;
  const combined = `${description}${suffix}`;
  return combined.length <= META_DESCRIPTION_LIMIT ? combined : description;
}

/** Join one catalogue entry to its SEO fields, price and device. */
function toService(treatment: Treatment, seo: ServiceSeo): Service {
  const pricing = getTreatmentPricing(treatment.slug);
  const machine = machineForTreatment(treatment.slug);

  // The device is worth a clause in the long description — it is the thing
  // that differs between clinics offering nominally the same treatment.
  const longDescription = machine
    ? `${treatment.what} ${machine.shortNote}`
    : treatment.what;

  return {
    slug: treatment.slug,
    name: treatment.name,
    category: treatment.category,
    seoTitle: seo.seoTitle,
    metaDescription: withPrice(seo.metaDescription, pricing?.from ?? null),
    keywords: seo.keywords,
    shortDescription: treatment.tagline,
    longDescription,
    priceAED: pricing?.from ?? null,
    priceUnit: pricing?.unit ?? null,
    duration: treatment.time,
    faqs: treatment.faqs.map((faq) => ({ question: faq.q, answer: faq.a })),
    relatedServices: treatment.related,
    lastUpdated: seo.lastUpdated,
    path: `/aesthetics/${treatment.slug}`,
  };
}

/**
 * A package as a Service.
 *
 * Packages have their own catalogue, but for search they are the same kind of
 * thing as a treatment — a page with a title, a price and questions people
 * ask. Mapping them here means /api/seo-audit analyses all twenty-four pages
 * instead of listing twelve of them as "traffic we cannot account for".
 */
function packageToService(pkg: ClinicPackage): Service {
  return {
    slug: pkg.slug,
    name: pkg.name,
    category: pkg.category === "health" ? "Health Package" : "Lab Panel",
    seoTitle: packageSeoTitle(pkg),
    metaDescription: packageMetaDescription(pkg),
    keywords: pkg.keywords,
    shortDescription: pkg.description,
    longDescription: pkg.longDescription,
    priceAED: pkg.priceAED,
    priceUnit: "per package",
    // Not a timed appointment — the clinic schedules a slot for it.
    duration: null,
    faqs: packageFaqs(pkg),
    relatedServices: [],
    lastUpdated: pkg.lastUpdated,
    path: packageHref(pkg.slug),
  };
}

/** Every service, in catalogue order. */
export const SERVICES: Service[] = [
  ...TREATMENT_LIST.flatMap((treatment) => {
    const seo = SERVICE_SEO[treatment.slug];
    return seo ? [toService(treatment, seo)] : [];
  }),
  ...ALL_PACKAGES.map(packageToService),
];

export const SERVICE_SLUGS: string[] = SERVICES.map((service) => service.slug);

export function getService(slug: string): Service | undefined {
  return SERVICES.find((service) => service.slug === slug);
}

/** The service a URL path belongs to — used to match GSC rows back to content. */
export function getServiceByPath(pathname: string): Service | undefined {
  const path = pathname.replace(/\/+$/, "") || "/";
  return SERVICES.find((service) => service.path === path);
}

/**
 * Everything a query could reasonably be expected to already be covered by,
 * lower-cased. The audit uses this to decide whether a query the site ranks
 * for is actually addressed by the page.
 */
export function serviceCoverageText(service: Service): string {
  return [
    service.name,
    service.seoTitle,
    service.metaDescription,
    service.shortDescription,
    service.longDescription,
    ...service.keywords,
    ...service.faqs.flatMap((faq) => [faq.question, faq.answer]),
  ]
    .join(" ")
    .toLowerCase();
}

// Dev-time guard. A description over the limit is silently truncated by Google
// with an ellipsis, which is exactly the kind of thing nobody notices.
if (process.env.NODE_ENV !== "production") {
  for (const service of SERVICES) {
    if (service.metaDescription.length > META_DESCRIPTION_LIMIT) {
      console.error(
        `services.ts: metaDescription for "${service.slug}" is ` +
          `${service.metaDescription.length} chars (limit ${META_DESCRIPTION_LIMIT}).`,
      );
    }
  }

  for (const slug of Object.keys(SERVICE_SEO)) {
    if (!getTreatment(slug)) {
      console.error(
        `services.ts: SERVICE_SEO["${slug}"] matches no treatment in ` +
          `lib/aesthetics-data.ts — its metadata will never be used.`,
      );
    }
  }

  for (const treatment of TREATMENT_LIST) {
    if (!SERVICE_SEO[treatment.slug]) {
      console.error(
        `services.ts: treatment "${treatment.slug}" has no SERVICE_SEO entry — ` +
          `it will be missing from the sitemap and the SEO audit.`,
      );
    }
  }
}
