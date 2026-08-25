/**
 * The clinic's aesthetic devices.
 *
 * These pages are about the *machine* — who makes it, what it does, how a
 * session runs. The clinical detail (aftercare, FAQs, full pricing) lives on
 * the matching treatment page in lib/aesthetics-data.ts, and `treatmentSlug`
 * is the link between the two, so the same facts are never written twice.
 */

import type { StaticImageData } from "next/image";
import smartAiPhoto from "@/public/Smart_ai.png";
import mnrfPhoto from "@/public/mnRF.jpg";
// tech_1.png, not candle.jpg: the latter is a 900x505 manufacturer banner
// carrying a stock model and Syneron branding. This is a clean cut-out of the
// machine itself, which is what the tinted machine-shot frame is built for.
import candelaPhoto from "@/public/tech_1.png";

export interface MachineStep {
  title: string;
  detail: string;
}

export interface Machine {
  /** URL segment under /AIMachines — kept as-is so existing links still work. */
  id: string;
  /** Page h1, and the plain part of it that the accent span follows. */
  name: string;
  accent: string;
  /** The device as the manufacturer names it. */
  device: string;
  maker: string;
  eyebrow: string;
  hook: string;
  tagline: string;
  what: string;
  how: string;
  steps: MachineStep[];
  benefits: string[];
  /** Hardware facts, shown as a spec list. */
  specs: { label: string; value: string }[];
  /**
   * One line naming the device, for the callout on the treatment page.
   * Written to stand alone — it is read by people who came for the treatment
   * and may not know the machine by name.
   */
  shortNote: string;
  /** Why this particular device is worth caring about, as a patient. */
  whyItMatters: string[];
  suits: string;
  expect: string;
  /** The treatment in lib/aesthetics-data.ts this device delivers. */
  treatmentSlug: string;
  /** Name carried into the booking form. */
  bookingName: string;
  photo: StaticImageData;
  photoAlt: string;
}

export const MACHINES: Record<string, Machine> = {
  smart_ai: {
    id: "smart_ai",
    name: "Smart AI",
    accent: "HydraFacial",
    // Named in full: "Alix" alone means nothing to someone who came looking
    // for a HydraFacial.
    device: "Alix Smart AI HydraFacial",
    maker: "German-engineered",
    eyebrow: "THE TECHNOLOGY · SMART AESTHETICS, DUBAI",
    hook: "I want a facial that reads my skin instead of guessing",
    tagline:
      "AI-guided cleanse, extraction and hydration in a single session",
    what:
      "Alix is the German-engineered HydraFacial platform we use for medical facials. A real-time AI skin analyser reads the surface before the session starts, and pressure sensors in the handpiece adjust as it moves — so suction and serum are matched to the area being worked on rather than set once at the start.",
    how:
      "The session runs as one continuous pass: the skin is analysed, then cleansed and exfoliated, congestion is lifted out under controlled vacuum, and hydrating serum is delivered into the freshly cleared surface. Nothing about it is abrasive, and there is no recovery period afterwards.",
    steps: [
      {
        title: "Scan & analyse",
        detail: "The AI analyser reads your skin and sets the starting protocol.",
      },
      {
        title: "Cleanse & extract",
        detail:
          "Exfoliation and controlled vacuum clear congestion and blackheads.",
      },
      {
        title: "Hydrate & glow",
        detail: "Serum is infused into the cleared surface and sealed.",
      },
    ],
    benefits: [
      "Intelligent skin analysis before the first pass",
      "Deep cleansing and exfoliation",
      "Intense hydration",
      "Blackhead and congestion extraction",
      "Instant glow with no recovery time",
      "Protocol customised per area, not per face",
    ],
    specs: [
      { label: "Device", value: "Alix HydraFacial platform" },
      { label: "Guidance", value: "Real-time AI skin analyser" },
      { label: "Handpiece", value: "AI pressure sensors, auto-adjusting" },
      { label: "Session", value: "Analyse · cleanse · extract · hydrate" },
    ],
    shortNote:
      "Your HydraFacial is performed on Alix — a state-of-the-art, German-engineered platform guided by AI, not a generic hydradermabrasion machine.",
    whyItMatters: [
      "The AI skin analyser reads your skin before the first pass, so the protocol is set from what your skin is actually doing that day — not from a standard routine applied to everyone.",
      "Pressure sensors in the handpiece adjust in real time as it moves, so suction stays firm enough to clear congestion on the nose and gentle enough for the skin around the eyes.",
      "Settings are recorded rather than judged by feel, so a session that worked well for your skin can be repeated exactly next time.",
      "Because the machine handles the precision, the therapist's attention stays on you — not on manually dialling the device between zones.",
    ],
    suits:
      "Anyone wanting a visible improvement in clarity and hydration without downtime — including before an event. It suits congested and dull skin particularly well, and it is gentle enough to sit alongside other treatments.",
    expect:
      "Skin looks clearer and better hydrated the same day. It is a maintenance treatment rather than a one-off fix, so the effect is best held with a regular interval agreed at your consultation.",
    treatmentSlug: "hydrafacial",
    bookingName: "HydraFacial",
    photo: smartAiPhoto,
    photoAlt: "Alix Smart AI HydraFacial system at Smart Care Polyclinic",
  },

  mnRF: {
    id: "mnRF",
    name: "Fractional RF",
    accent: "Microneedling",
    device: "Micro Derma Pro",
    maker: "Fractional radiofrequency",
    eyebrow: "THE TECHNOLOGY · SMART AESTHETICS, DUBAI",
    hook: "I want firmer skin without surgery",
    tagline:
      "Microneedling and radiofrequency together, for collagen at depth",
    what:
      "Micro Derma Pro is a dual-action system: insulated microneedles create controlled channels in the skin, and radiofrequency energy is delivered from their tips at a set depth. The combination reaches deeper than needling alone, which is what makes it useful for texture and laxity rather than surface polish.",
    how:
      "Depth and energy are set for the area being treated, so the same device handles delicate skin around the eyes and thicker skin on the cheeks or body. The controlled injury and the heat together trigger the skin's own remodelling response, and new collagen builds over the weeks that follow.",
    steps: [
      {
        title: "Precision entry",
        detail: "Insulated microneedles create channels at a controlled depth.",
      },
      {
        title: "Thermal energy",
        detail: "RF is released at the needle tips to heat the deeper layer.",
      },
      {
        title: "Tighten & remodel",
        detail: "Collagen rebuilds over the following weeks, firmer and smoother.",
      },
    ],
    benefits: [
      "Non-surgical lifting effect",
      "Skin tightening",
      "Wrinkle reduction",
      "Pore refinement",
      "Acne scarring and other scars",
      "Stretch marks",
    ],
    specs: [
      { label: "Device", value: "Micro Derma Pro" },
      { label: "Action", value: "Microneedling + fractional radiofrequency" },
      { label: "Needles", value: "Insulated, adjustable depth" },
      { label: "Areas", value: "Face, neck, and body" },
    ],
    shortNote:
      "Your RF microneedling is performed on the Micro Derma Pro — insulated needles with radiofrequency delivered at a set depth.",
    whyItMatters: [
      "The needles are insulated, so the energy is released at the tip in the deeper layer rather than through the surface of the skin.",
      "Depth and energy are set per zone, which is what allows deeper work on scarring and a conservative setting around the eyes in the same session.",
      "Delivering the heat below the surface is why this carries a lower pigmentation risk on darker skin than ablative resurfacing.",
    ],
    suits:
      "Best for acne scarring, enlarged pores, early laxity and crêpey texture. It is a course treatment — a plan is set at consultation rather than sold as a single session.",
    expect:
      "Redness on the day, settling over the following day or two. The real change is gradual: collagen remodels over weeks, so results build across a course rather than appearing straight after the first session.",
    treatmentSlug: "rf-microneedling",
    bookingName: "RF Microneedling",
    photo: mnrfPhoto,
    photoAlt: "Micro Derma Pro RF microneedling system at Smart Care Polyclinic",
  },

  GentleMax: {
    id: "GentleMax",
    name: "Candela",
    accent: "GentleMax Pro",
    // The maker's name is half the reason patients ask for this device, so it
    // is part of the device name rather than left to the caption.
    device: "Candela GentleMax Pro",
    maker: "Candela",
    eyebrow: "THE TECHNOLOGY · SMART AESTHETICS, DUBAI",
    hook: "I'm tired of shaving the same places every week",
    tagline:
      "The dual-wavelength laser platform behind our hair removal",
    what:
      "The GentleMax Pro is Candela's dual-wavelength laser and the device most clinics measure others against. We use it for laser hair removal. Ours is the current 2026 model, sourced directly from the original distributor — which matters more than it sounds: grey-market and counterfeit laser heads are a real problem in this market, and they are the reason to ask any clinic where their device came from.",
    how:
      "Two wavelengths in one platform mean the settings can be matched to your skin tone and hair type instead of forcing one setting onto everyone. Candela's DCD cooling sprays the surface of the skin immediately before each pulse, so the follicle takes the energy while the skin stays protected and the pulse stays comfortable.",
    steps: [
      {
        title: "Assess & patch test",
        detail:
          "Skin tone and hair type set the wavelength and energy; a test patch comes first.",
      },
      {
        title: "Cooled pulses",
        detail:
          "DCD cooling protects the surface as each pulse heats the follicle.",
      },
      {
        title: "Shed & repeat",
        detail:
          "Treated hair sheds over one to three weeks; sessions are spaced to catch regrowth.",
      },
    ],
    benefits: [
      "Long-term hair reduction",
      "Fewer ingrown hairs and less shaving irritation",
      "Treats areas from a small upper lip up to full legs",
      "Authentic 2026 model from the original distributor",
      "DCD™ cooling for comfort",
      "Settings matched to every skin tone",
    ],
    specs: [
      { label: "Device", value: "Candela GentleMax Pro, 2026 model" },
      { label: "Wavelengths", value: "Dual — matched to skin tone and hair" },
      { label: "Cooling", value: "DCD™ dynamic cooling device" },
      { label: "Sourcing", value: "Direct from the original distributor" },
    ],
    shortNote:
      "Your laser hair removal is performed on the Candela GentleMax Pro — the 2026 model, sourced direct from the original distributor.",
    whyItMatters: [
      "Two wavelengths in one platform mean the setting is matched to your skin tone and hair type, instead of one setting being forced onto everyone.",
      "Candela's DCD cooling sprays the skin immediately before each pulse, which is what keeps the surface protected while the follicle takes the energy.",
      "Ours came direct from the original distributor. Grey-market and counterfeit laser heads are a real problem in this market — it is a fair question to ask any clinic.",
    ],
    suits:
      "Hair that carries pigment responds; grey, white and very fine blonde hair largely does not, and a doctor should tell you that before you buy a course. All skin tones can be treated with the correct wavelength and a conservative approach where needed.",
    expect:
      "Shedding starts one to three weeks after each session, with a meaningful drop in density by the third or fourth. A full course gives long-term reduction with occasional maintenance — not permanent removal, whatever else you may have been told.",
    treatmentSlug: "laser-hair-removal",
    bookingName: "Laser Hair Removal",
    photo: candelaPhoto,
    photoAlt: "Candela GentleMax Pro laser system at Smart Care Polyclinic",
  },
};

export const MACHINE_LIST: Machine[] = Object.values(MACHINES);

export function machineHref(id: string): string {
  return `/AIMachines/${id}`;
}

export function getMachine(id: string): Machine | undefined {
  return Object.prototype.hasOwnProperty.call(MACHINES, id)
    ? MACHINES[id]
    : undefined;
}

/**
 * The device a treatment is delivered on, if we own one.
 *
 * The reverse of `treatmentSlug`, so the treatment page can name its machine
 * without a second mapping to keep in step. Most treatments are injectables
 * or IV and have no device — those return undefined and render nothing.
 */
export function machineForTreatment(slug: string): Machine | undefined {
  return MACHINE_LIST.find((machine) => machine.treatmentSlug === slug);
}
