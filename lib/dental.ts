/**
 * Dentistry — services and published prices.
 *
 * Prices are transcribed from the clinic's own price card. Two shapes appear
 * on that card and both are preserved here rather than flattened:
 *
 *   fixed  — "Filling per tooth AED 85". The price is per unit and the unit
 *            is named, so nobody reads AED 85 as the cost of a whole mouth.
 *   from   — aligners, where the total depends on the plan. Quoted as "from"
 *            because a single figure would be wrong for most cases.
 *
 * The consultation is free (Dr Rabiya Zafar's fee is 0 in lib/pricing.ts), so
 * every price here is confirmed to the patient before any work begins.
 *
 * NOTE: wisdom teeth. The department evaluates them but does not extract them,
 * so no extraction price is listed and the copy says so plainly. Quoting an
 * extraction price for a tooth we do not remove would be worse than silence.
 */

export interface DentalService {
  slug: string;
  name: string;
  /** AED. */
  priceAED: number;
  /** What the price covers — "per tooth", "per arch". */
  unit: string;
  /** True where the figure is a starting price rather than the price. */
  isFrom?: boolean;
  /** What it is, in a patient's words. */
  description: string;
  /** What the appointment involves or includes. */
  detail: string;
}

/** The dental consultation is free — confirmed in lib/pricing.ts. */
export const DENTAL_CONSULTATION_IS_FREE = true;

/** Ordered by price, as the clinic's own card presents them. */
export const DENTAL_SERVICES: DentalService[] = [
  {
    slug: "tooth-jewellery",
    name: "Tooth jewellery",
    priceAED: 59,
    unit: "per gem",
    description:
      "A small decorative gem bonded to the surface of a tooth, with no drilling involved.",
    detail:
      "Fitted in a single short appointment and removable later without damaging the enamel underneath.",
  },
  {
    slug: "deep-teeth-cleaning",
    name: "Deep teeth cleaning",
    priceAED: 79,
    unit: "per session",
    description:
      "Scaling and polishing that removes the hardened plaque a toothbrush cannot shift, above and just below the gumline.",
    detail:
      "The usual first step where gums bleed when brushing. Your dentist will say whether one session is enough or whether the gums need a course.",
  },
  {
    slug: "filling-per-tooth",
    name: "Filling",
    priceAED: 85,
    unit: "per tooth",
    description:
      "A tooth-coloured filling that restores a tooth after decay or a chip, matched to the shade of the tooth beside it.",
    detail:
      "Priced per tooth, so the figure you are quoted depends on how many teeth need work — you will have that number before we start.",
  },
  {
    slug: "braces-removal",
    name: "Braces removal",
    priceAED: 179,
    unit: "per arch",
    description:
      "Removal of fixed braces, including taking off the brackets and cleaning the adhesive from the enamel.",
    detail:
      "For braces fitted elsewhere as well as here. A retainer plan is discussed separately, because keeping teeth in place is the part that fails most often.",
  },
  {
    slug: "tooth-extraction",
    name: "Tooth extraction",
    priceAED: 199,
    unit: "per tooth",
    description:
      "Removal of a tooth that cannot be saved, under local anaesthetic.",
    detail:
      "Simple extractions only. We assess wisdom teeth but do not remove them — where surgical removal is needed, the dentist will tell you at the consultation.",
  },
  {
    slug: "teeth-whitening",
    name: "Teeth whitening",
    priceAED: 279,
    unit: "per session",
    description:
      "In-clinic whitening that lifts staining from coffee, tea and smoking.",
    detail:
      "Whitening works on natural enamel — it does not change the colour of crowns, veneers or fillings, so the dentist checks what you have before booking it.",
  },
  {
    slug: "root-canal",
    name: "Root canal",
    priceAED: 599,
    unit: "per tooth",
    description:
      "Treating infection inside the tooth so the tooth can be kept rather than removed.",
    detail:
      "Priced per tooth. A crown is often recommended afterwards to protect it, and that is quoted separately so you can decide with the full picture.",
  },
  {
    slug: "clear-aligners",
    name: "Clear aligners",
    priceAED: 4999,
    unit: "per treatment plan",
    isFrom: true,
    description:
      "Removable clear aligners that straighten teeth gradually, as an alternative to fixed braces.",
    detail:
      "From AED 4,999 — the total depends on how much movement is needed and how many aligners that takes. You get the full figure and the expected duration before anything is ordered.",
  },
];

/** The cheapest published dental price. */
export function dentalPriceFrom(): number {
  return Math.min(...DENTAL_SERVICES.map((service) => service.priceAED));
}

export function getDentalService(slug: string): DentalService | undefined {
  return DENTAL_SERVICES.find((service) => service.slug === slug);
}
