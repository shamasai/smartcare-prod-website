/**
 * The hero banner's short copy — the strapline and the three feature chips.
 *
 * Transcribed from the clinic's own banner artwork, with four claims changed
 * because they would not survive a DHA advertising review or contradict what
 * the treatment page itself says:
 *
 *   "Painless"      → "Cooled comfort".  The laser page's own FAQ says most
 *                     people describe a hot elastic-band snap. Two statements
 *                     on one page that disagree is worse than either alone.
 *   "Quick & Safe"  → "Short appointment". "Safe" is an absolute claim about
 *                     a medical procedure; the aftercare list on the same page
 *                     documents real side effects.
 *   "Prevents Lines"→ "Softens lines".  Botox relaxes the muscle that creates
 *                     dynamic lines; "prevents" overstates it.
 *   "Fat Management"→ "Doctor-led plan". Nothing in the weight-loss copy
 *                     supports a fat-management claim.
 *
 * A treatment with no entry renders its hero exactly as before.
 */

export interface TreatmentBanner {
  /** The two- or three-beat strapline under the title. */
  strapline: string;
  /** Three short feature labels. Never more — four stops being scannable. */
  features: [string, string, string];
}

export const TREATMENT_BANNERS: Record<string, TreatmentBanner> = {
  profhilo: {
    strapline: "Deep hydration. Natural radiance.",
    features: ["Hydrates", "Firms", "Rejuvenates"],
  },
  jalupro: {
    strapline: "Skin quality from within.",
    features: ["Collagen boost", "Fine lines", "Skin repair"],
  },
  mesotherapy: {
    strapline: "Nourish. Revitalise. Renew.",
    features: ["Glowing skin", "Hydration", "Even tone"],
  },
  botox: {
    strapline: "Smooth expression. Stay you.",
    features: ["Wrinkle relaxer", "Softens lines", "Short appointment"],
  },
  fillers: {
    strapline: "Restore volume. Enhance contour.",
    features: ["Volume", "Contour", "Natural look"],
  },
  "iv-revitalife": {
    strapline: "Revive from within.",
    features: ["Energy", "Immunity", "Hydration"],
  },
  "laser-hair-removal": {
    strapline: "Smooth skin, session by session.",
    features: ["Long lasting", "Cooled comfort", "All skin tones"],
  },
  "rf-microneedling": {
    strapline: "Renew. Tighten. Transform.",
    features: ["Skin tightening", "Collagen boost", "Texture"],
  },
  hydrafacial: {
    strapline: "Cleanse. Extract. Hydrate. Glow.",
    features: ["Deep cleanse", "Hydration", "Instant glow"],
  },
  "weight-loss": {
    strapline: "Smart approach. Lasting change.",
    features: ["Personalised plan", "Doctor-led", "Reviewed monthly"],
  },
  "prp-hair-restoration": {
    strapline: "Your own platelets, put to work.",
    features: ["Scalp health", "Thinning hair", "Course-based"],
  },
  "hair-mesotherapy": {
    strapline: "Feed the follicle.",
    features: ["Nutrient boost", "Thinning hair", "Course-based"],
  },
};

export function getTreatmentBanner(slug: string): TreatmentBanner | undefined {
  return TREATMENT_BANNERS[slug];
}
