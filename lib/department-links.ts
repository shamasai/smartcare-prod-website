/**
 * What a department should point at — packages, treatments and the clinicians
 * who work in it.
 *
 * Departments come from Supabase and are keyed by name, so this map is keyed by
 * name too — normalised, and with the aliases a clinic realistically uses, so
 * renaming a department in the CMS or adding a new one does not silently drop
 * its links.
 *
 * The live department list has near-duplicates ("Cosmetics and Aesthetics"
 * beside "Dermatology" and "Laser Hair Removal"; "Family Medicine" beside
 * "General Practitioner"). Rather than let the overlap leave pages empty, each
 * is mapped explicitly here. Merging them is a CMS decision, not a code one.
 *
 * An unmapped department renders nothing rather than a wrong guess.
 */

import { ALL_PACKAGES, type ClinicPackage } from "@/lib/packages";
import { TREATMENT_LIST, type Treatment } from "@/lib/aesthetics-data";
import { DOCTOR_PROFILES, type DoctorProfile } from "@/lib/doctors-catalogue";

interface DepartmentLinks {
  /** Package slugs, in the order they should appear. */
  packages: string[];
  /** Aesthetic treatment slugs. */
  treatments: string[];
  /**
   * Canonical doctor names from lib/doctors-catalogue.ts, in display order.
   *
   * Explicit rather than derived from each doctor's own `department`, because
   * clinicians work across departments: the two GPs with an aesthetics
   * privilege belong on the dermatology and aesthetics pages as well as their
   * own, and no single-department field can express that.
   */
  doctors: string[];
  /** One line introducing the block on that department's page. */
  intro: string;
  /** An extra call-to-action, where the department's prices live elsewhere. */
  priceLink?: { href: string; label: string };
}

/**
 * Lower-cased, punctuation and filler words removed, so "Obstetrics &
 * Gynaecology", "Obstetrics and Gynecology" and "obs gynae" all land on the
 * same key.
 */
function normalise(name: string): string {
  return name
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z ]/g, " ")
    .replace(/\b(and|the|of|department|dept|clinic)\b/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const GPS = ["Dr. Sanobar Khan", "Dr. Amani Elshikh", "Dr. Rabia Umar"];
/** The two GPs who hold an aesthetics privilege, so they list under skin too. */
const GP_AESTHETICS = ["Dr. Sanobar Khan", "Dr. Rabia Umar"];

const LINKS: Record<string, DepartmentLinks> = {
  "general practitioner": {
    packages: [
      "smart-essential-health",
      "smart-total-health",
      "smart-extra-health",
      "fatigue-panel",
      "diabetic-panel",
      "essential-vitamins",
      "cardiac-panel",
    ],
    treatments: ["weight-loss", "iv-revitalife"],
    doctors: GPS,
    intro:
      "Most GP visits that start with a symptom end with bloods. These bundles cover the common ones at a set price, each with what it includes listed in full.",
  },

  "obstetrics gynaecology": {
    packages: [
      "first-trimester-pregnancy-package",
      "second-trimester-pregnancy-package",
      "second-third-trimester-combo-package",
      "third-trimester-pregnancy-package",
      "obstetrics-panel",
      "well-woman-panel",
    ],
    treatments: [],
    doctors: ["Dr. Rasheeda J. Bhavnagarwala", "Dr. Dipa Rajiv Sangole"],
    intro:
      "Antenatal care is available as trimester packages, so the consultations, scans and screening for each stage are arranged in one go.",
  },

  dentistry: {
    packages: [],
    treatments: [],
    doctors: ["Dr. Rabiya Zafar"],
    intro:
      "Dental consultations are free — the fee applies only once you and the dentist agree on treatment. Every price is published per tooth, per arch or per session.",
    priceLink: { href: "/packages#dental", label: "See dental prices" },
  },

  dermatology: {
    packages: ["hair-loss-panel"],
    treatments: [
      "hydrafacial",
      "rf-microneedling",
      "profhilo",
      "mesotherapy",
      "prp-hair-restoration",
    ],
    doctors: ["Dr. Shima Elamin", ...GP_AESTHETICS],
    intro:
      "Skin and hair treatments run under Smart Aesthetics, with a doctor consultation before any plan.",
  },

  "cosmetics aesthetics": {
    packages: [],
    treatments: [
      "profhilo",
      "botox",
      "fillers",
      "jalupro",
      "mesotherapy",
      "hydrafacial",
      "rf-microneedling",
      "laser-hair-removal",
    ],
    doctors: ["Dr. Shima Elamin", ...GP_AESTHETICS, "Rhea Espiritu"],
    intro:
      "The full aesthetic menu, from injectables to laser and facials — every plan starts with a consultation that says honestly what will and will not help.",
  },

  "laser hair removal": {
    packages: [],
    treatments: ["laser-hair-removal", "rf-microneedling"],
    doctors: ["Rhea Espiritu", ...GP_AESTHETICS],
    intro:
      "Laser is delivered on the Candela GentleMax Pro, with settings matched to your skin tone and a patch test before the first full session.",
  },

  "internal medicine": {
    packages: [
      "smart-total-health",
      "smart-extra-health",
      "cardiac-panel",
      "diabetic-panel",
      "stress-burnout",
      "well-man-panel",
    ],
    treatments: ["weight-loss"],
    doctors: ["Dr. Mehak Muhammad Hanif"],
    intro:
      "Screening bundles that cover the metabolic and cardiac markers an internal medicine review usually asks for, at a set price.",
  },

  laboratory: {
    packages: [
      "fatigue-panel",
      "diabetic-panel",
      "hair-loss-panel",
      "essential-vitamins",
      "cardiac-panel",
      "stress-burnout",
      "well-man-panel",
      "well-woman-panel",
    ],
    treatments: [],
    doctors: [],
    intro:
      "Every lab panel is priced as a bundle, with the tests it contains listed in full — no itemised surprises afterwards.",
  },

  "iv infusion therapy": {
    packages: ["essential-vitamins", "fatigue-panel"],
    treatments: ["iv-revitalife"],
    doctors: [...GPS, "Dr. Mehak Muhammad Hanif"],
    intro:
      "Infusions are given under medical supervision after an assessment, with bloods first where a deficiency is suspected.",
  },
};

/** Spellings that should resolve to one of the keys above. */
const ALIASES: Record<string, string> = {
  "obstetrics gynecology": "obstetrics gynaecology",
  "obs gynae": "obstetrics gynaecology",
  "obs gyne": "obstetrics gynaecology",
  obgyn: "obstetrics gynaecology",
  "ob gyn": "obstetrics gynaecology",
  gynaecology: "obstetrics gynaecology",
  gynecology: "obstetrics gynaecology",
  "women s health": "obstetrics gynaecology",
  "family medicine": "general practitioner",
  "general medicine": "general practitioner",
  gp: "general practitioner",
  "general physician": "general practitioner",
  "skin care": "dermatology",
  dermatologist: "dermatology",
  dental: "dentistry",
  aesthetics: "cosmetics aesthetics",
  cosmetics: "cosmetics aesthetics",
  "cosmetic aesthetics": "cosmetics aesthetics",
  "medical aesthetics": "cosmetics aesthetics",
  "botox fillers": "cosmetics aesthetics",
  "laser therapy": "laser hair removal",
  laser: "laser hair removal",
  lab: "laboratory",
  laboratories: "laboratory",
  "iv infusion": "iv infusion therapy",
  "iv therapy": "iv infusion therapy",
  "iv drip": "iv infusion therapy",
};

export interface DepartmentRelated {
  packages: ClinicPackage[];
  treatments: Treatment[];
  doctors: DoctorProfile[];
  intro: string;
  priceLink?: { href: string; label: string };
}

/**
 * The packages, treatments and clinicians to show on a department page.
 *
 * Returns null only when the department has no mapping at all — a mapping with
 * doctors but no packages still renders, because the doctors are the point.
 */
export function getDepartmentRelated(
  departmentName: string,
): DepartmentRelated | null {
  const key = normalise(departmentName);
  const resolved = LINKS[key] ?? LINKS[ALIASES[key] ?? ""];

  if (!resolved) return null;

  const packages = resolved.packages.flatMap((slug) => {
    const pkg = ALL_PACKAGES.find((entry) => entry.slug === slug);
    return pkg ? [pkg] : [];
  });

  const treatments = resolved.treatments.flatMap((slug) => {
    const treatment = TREATMENT_LIST.find((entry) => entry.slug === slug);
    return treatment ? [treatment] : [];
  });

  const doctors = resolved.doctors.flatMap((name) => {
    const doctor = DOCTOR_PROFILES.find((entry) => entry.name === name);
    return doctor ? [doctor] : [];
  });

  if (
    packages.length === 0 &&
    treatments.length === 0 &&
    doctors.length === 0 &&
    !resolved.priceLink
  ) {
    return null;
  }

  return {
    packages,
    treatments,
    doctors,
    intro: resolved.intro,
    priceLink: resolved.priceLink,
  };
}

/** The departments a treatment should link back to. */
export function departmentsForTreatment(slug: string): string[] {
  return Object.entries(LINKS)
    .filter(([, links]) => links.treatments.includes(slug))
    .map(([key]) => key);
}

// A slug or name that stops matching — because something was renamed — would
// silently vanish from its department. Say so at build time instead.
if (process.env.NODE_ENV !== "production") {
  for (const [department, links] of Object.entries(LINKS)) {
    for (const slug of links.packages) {
      if (!ALL_PACKAGES.some((pkg) => pkg.slug === slug)) {
        console.error(
          `department-links: "${department}" points at package "${slug}", ` +
            `which does not exist in lib/packages.ts.`,
        );
      }
    }
    for (const slug of links.treatments) {
      if (!TREATMENT_LIST.some((treatment) => treatment.slug === slug)) {
        console.error(
          `department-links: "${department}" points at treatment "${slug}", ` +
            `which does not exist in lib/aesthetics-data.ts.`,
        );
      }
    }
    for (const name of links.doctors) {
      if (!DOCTOR_PROFILES.some((doctor) => doctor.name === name)) {
        console.error(
          `department-links: "${department}" lists doctor "${name}", who is ` +
            `not in lib/doctors-catalogue.ts.`,
        );
      }
    }
  }

  for (const [alias, target] of Object.entries(ALIASES)) {
    if (!LINKS[target]) {
      console.error(
        `department-links: alias "${alias}" points at "${target}", which is ` +
          `not a key in LINKS.`,
      );
    }
  }
}
