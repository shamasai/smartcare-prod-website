/**
 * Doctor presentation catalogue.
 *
 * Unite EMR remains the source of truth for who can be booked and when — this
 * file only carries what the EMR does not return: the portrait, the department
 * grouping, the plain-language specialty and years of experience.
 *
 * Fees are NOT here. Every price on the site lives in lib/pricing.ts and is
 * attached below by name, so changing a consultation fee is a one-line edit in
 * one file.
 *
 * Entries are matched to the EMR list by name (see `findDoctorProfile`), so a
 * doctor who joins or leaves is handled by Unite; a doctor with no entry here
 * still books normally, just with an initials avatar and no fee shown.
 */

import { CONSULTATION_FEES, getConsultationFee } from "./pricing";

export { formatFee } from "./pricing";

/** What this file authors — presentation only, no money. */
interface DoctorProfileBase {
  /** Canonical display name, used when the EMR name is abbreviated. */
  name: string;
  department: string;
  specialty: string;
  experience: string;
  /** Path under /public, or null for an initials avatar. */
  photo: string | null;
}

/** What consumers get: the above, plus the fee resolved from lib/pricing.ts. */
export interface DoctorProfile extends DoctorProfileBase {
  /** Consultation fee in AED from the price list. 0 renders as "FREE". */
  fee: number | null;
  /** Pre-offer fee, struck through beside the current one. */
  originalFee: number | null;
}

/** Department chips, in the order they appear under the search box. */
/**
 * Departments that can be seen over video.
 *
 * A remote consultation only works where the doctor does not need to examine,
 * scan or treat you in the room — so general practice and internal medicine
 * are offered, while dentistry, obstetrics, dermatology and laser are not.
 */
export const TELEMEDICINE_DEPARTMENTS: readonly string[] = [
  "General Practitioner",
  "Internal Medicine",
];

export function isTelemedicineDepartment(department?: string | null): boolean {
  return !!department && TELEMEDICINE_DEPARTMENTS.includes(department);
}

export const DEPARTMENT_ORDER = [
  "General Practitioner",
  "Obstetrics and Gynaecology",
  "Dentistry",
  "Internal Medicine",
  "Dermatology",
  "Aesthetics",
] as const;

const DOCTOR_PROFILE_BASE: DoctorProfileBase[] = [
  {
    name: "Dr. Rabiya Zafar",
    department: "Dentistry",
    specialty: "Dentistry",
    experience: "10+ yrs",
    photo: "/Team/Dr_Rabiya.jpeg",
  },
  {
    name: "Dr. Sanobar Khan",
    department: "General Practitioner",
    specialty: "GP with Aesthetics Privilege",
    experience: "10+ yrs",
    photo: "/Team/Dr_sanobar.jpeg",
  },
  {
    name: "Dr. Rasheeda J. Bhavnagarwala",
    department: "Obstetrics and Gynaecology",
    specialty: "Obstetrics & Gynaecology",
    experience: "22 yrs",
    photo: "/Team/Dr_rasheeda.jpeg",
  },
  {
    name: "Dr. Dipa Rajiv Sangole",
    department: "Obstetrics and Gynaecology",
    specialty: "Obstetrics & Gynaecology",
    experience: "25 yrs",
    photo: null,
  },
  {
    name: "Dr. Amani Elshikh",
    department: "General Practitioner",
    specialty: "General Medicine",
    experience: "10+ yrs",
    photo: "/Team/Dr_amani.jpeg",
  },
  {
    name: "Dr. Rabia Umar",
    department: "General Practitioner",
    specialty: "GP with Aesthetics Privilege",
    experience: "10+ yrs",
    photo: "/Team/Dr_rabia.jpeg",
  },
  {
    name: "Dr. Mehak Muhammad Hanif",
    department: "Internal Medicine",
    specialty: "Internal Medicine Specialist",
    experience: "10+ yrs",
    photo: null,
  },
  {
    name: "Dr. Shima Elamin",
    department: "Dermatology",
    specialty: "Specialist Dermatologist",
    experience: "10+ yrs",
    photo: null,
  },
  {
    // A therapist rather than a doctor: laser is priced per area, so no
    // consultation fee, and no years-of-experience claim we can stand behind.
    name: "Rhea Espiritu",
    department: "Aesthetics",
    specialty: "Laser & Beauty Therapist",
    experience: "",
    photo: null,
  },
];

/**
 * The catalogue as consumers see it: presentation joined to the price list.
 * A doctor with no entry in CONSULTATION_FEES simply shows no fee.
 */
export const DOCTOR_PROFILES: DoctorProfile[] = DOCTOR_PROFILE_BASE.map(
  (profile) => {
    const money = getConsultationFee(profile.name);
    return {
      ...profile,
      fee: money ? money.fee : null,
      originalFee: money?.originalFee ?? null,
    };
  },
);

if (process.env.NODE_ENV !== "production") {
  // A fee keyed to a name that does not exist here would never be displayed.
  const known = new Set(DOCTOR_PROFILE_BASE.map((profile) => profile.name));
  for (const name of Object.keys(CONSULTATION_FEES)) {
    if (!known.has(name)) {
      console.error(
        `CONSULTATION_FEES["${name}"] does not match any doctor in ` +
          `DOCTOR_PROFILE_BASE — check the spelling, or the fee will never show.`,
      );
    }
  }
}

/** "Dr. Rasheeda J. Bhavnagarwala" → ["rasheeda", "bhavnagarwala"] */
export function nameTokens(value: string): string[] {
  return String(value ?? "")
    .toLowerCase()
    .replace(/\b(dr|doctor|prof|mr|mrs|ms)\b\.?/g, " ")
    .replace(/[^a-z\s]/g, " ")
    .split(/\s+/)
    .filter((token) => token.length > 1);
}

/** Edit distance, capped — only used on short name tokens. */
function editDistance(a: string, b: string): number {
  const rows = a.length + 1;
  const cols = b.length + 1;
  let prev = Array.from({ length: cols }, (_, i) => i);

  for (let i = 1; i < rows; i += 1) {
    const curr = [i];
    for (let j = 1; j < cols; j += 1) {
      curr[j] = Math.min(
        prev[j] + 1,
        curr[j - 1] + 1,
        prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
    }
    prev = curr;
  }

  return prev[cols - 1];
}

/**
 * How strongly two names refer to the same person.
 *
 * Exact token: 2 points. Near-miss token: 1 point — the same person is spelled
 * differently in each system ("Sanobar"/"Sanober", "Elshikh"/"Elsheikh",
 * "Mehak"/"Mahek"), and the EMR pads and duplicates parts of names
 * ("Dr. Mehak Muhammad Hanif  Muhammad Hanif").
 *
 * A single near-miss is never enough on its own: two different people who share
 * a surname ("Rabia Umar" / "Rabiya Zafar") score 1 and stay unmatched.
 */
function nameScore(a: string[], b: string[]): number {
  const taken = new Set<number>();
  let score = 0;

  for (const token of a) {
    let bestIndex = -1;
    let bestValue = 0;

    b.forEach((other, index) => {
      if (taken.has(index)) return;
      let value = 0;
      if (token === other) value = 2;
      else if (
        token.length >= 4 &&
        other.length >= 4 &&
        editDistance(token, other) <= 2
      )
        value = 1;
      if (value > bestValue) {
        bestValue = value;
        bestIndex = index;
      }
    });

    if (bestIndex >= 0) {
      taken.add(bestIndex);
      score += bestValue;
    }
  }

  return score;
}

/**
 * Find the one entry whose name refers to the same person, or null.
 *
 * Returns null on a tie rather than guessing — a wrong match here would put the
 * wrong doctor's photo, bio or fee on screen.
 */
export function matchByName<T>(
  name: string | null | undefined,
  items: readonly T[],
  getName: (item: T) => string,
  minScore = 3,
): T | null {
  const tokens = nameTokens(name ?? "");
  if (!tokens.length) return null;

  const ranked = items
    .map((item) => ({ item, score: nameScore(tokens, nameTokens(getName(item))) }))
    .filter((entry) => entry.score >= minScore)
    .sort((a, b) => b.score - a.score);

  if (!ranked.length) return null;
  if (ranked.length > 1 && ranked[0].score === ranked[1].score) return null;
  return ranked[0].item;
}

/** Match an EMR doctor name to a catalogue entry. */
export function findDoctorProfile(name?: string | null): DoctorProfile | null {
  return matchByName(name, DOCTOR_PROFILES, (profile) => profile.name);
}

/** "Dr. Dipa Rajiv Sangole" → "DR" */
export function initials(name?: string | null): string {
  const tokens = nameTokens(name ?? "");
  if (!tokens.length) return "DR";
  return tokens
    .slice(0, 2)
    .map((token) => token[0].toUpperCase())
    .join("");
}
