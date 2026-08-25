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
  /**
   * Post-nominal qualifications, exactly as the clinic has confirmed them.
   *
   * Absent means NOT SUPPLIED, never "none" — a doctor practising in the UAE
   * holds qualifications whether or not this file records them. Guessing a
   * credential on a medical profile is the one error here that could actually
   * harm someone, so an unconfirmed doctor shows no qualification line at all.
   */
  credentials?: string[];
  /**
   * Languages this clinician consults in, as confirmed by the clinic.
   *
   * Worth publishing in Deira specifically: patients routinely search for a
   * doctor who speaks their language, and it is the detail that decides which
   * clinic they call. Absent means not supplied, never "English only".
   */
  languages?: string[];
  /**
   * What this clinician treats, in a patient's words.
   *
   * Written for search as much as for reading: people type "gynaecologist
   * Deira PCOS" or "dentist Dubai root canal", and these are the phrases that
   * match. Scope-of-practice statements only — no outcome claims.
   */
  treats?: string[];
  /** Two or three sentences for the profile page and its meta description. */
  focus?: string;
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
    treats: [
      "Routine check-ups and dental hygiene",
      "Tooth-coloured fillings",
      "Root canal treatment and re-treatment",
      "Crowns, bridges, inlays and onlays",
      "Gum disease — gingivitis and periodontitis",
      "Simple and complex extractions",
      "Teeth whitening and veneers",
      "Clear aligners",
      "Emergency dentistry — toothache, fractures, lost fillings",
    ],
    focus:
      "Dr Rabiya Zafar leads dentistry at Smart Care Polyclinic in Deira, Dubai, covering everything from a routine check-up and hygiene visit through to root canal treatment, crowns, whitening and clear aligners. The dental consultation is free, so the examination, the X-ray review and a written treatment plan all come before any fee is discussed.",
    languages: ["English", "Hindi", "Urdu", "Punjabi"],
  },
  {
    name: "Dr. Sanobar Khan",
    department: "General Practitioner",
    specialty: "GP with Aesthetics Privilege",
    experience: "10+ yrs",
    photo: "/Team/Dr_sanobar.jpeg",
    treats: [
      "General practice — coughs, infections and everyday illness",
      "Chronic condition reviews and repeat prescriptions",
      "Health screening and blood test interpretation",
      "Botox and dermal fillers",
      "Profhilo and skin boosters",
      "Mesotherapy and HydraFacial",
      "Laser hair removal consultations",
    ],
    focus:
      "Dr Sanobar Khan is a general practitioner at Smart Care Polyclinic in Deira, Dubai who also holds an aesthetics privilege, so one appointment can cover both a medical concern and an aesthetic one. Day to day that means everyday illness, chronic condition reviews and screening bloods alongside injectables, skin boosters and facials.",
    languages: ["English", "Hindi", "Urdu"],
  },
  {
    name: "Dr. Rasheeda J. Bhavnagarwala",
    department: "Obstetrics and Gynaecology",
    specialty: "Obstetrics & Gynaecology",
    experience: "22 yrs",
    photo: "/Team/Dr_rasheeda.png",
    treats: [
      "Antenatal care and trimester packages",
      "Pregnancy ultrasound, NT and anomaly scans",
      "PCOS and hormonal irregularity",
      "Heavy, painful or irregular periods",
      "Menopause and perimenopause",
      "Pap smear and cervical screening",
      "Contraception advice and fitting",
      "Pre-conception and fertility advice",
    ],
    focus:
      "Dr Rasheeda J. Bhavnagarwala is an obstetrician and gynaecologist at Smart Care Polyclinic in Deira, Dubai with 22 years in practice. She looks after pregnancy from confirmation through to delivery preparation, and the gynaecology around it — PCOS, irregular or painful periods, menopause, cervical screening and contraception. Her consultation includes an ultrasound.",
    credentials: ["MRCOG (UK)", "MD"],
    languages: ["English", "Arabic", "Hindi", "Urdu", "Tamil", "Gujarati"],
  },
  {
    name: "Dr. Dipa Rajiv Sangole",
    department: "Obstetrics and Gynaecology",
    specialty: "Obstetrics & Gynaecology",
    experience: "25 yrs",
    photo: null,
    treats: [
      "Antenatal care and trimester packages",
      "Pregnancy ultrasound and growth scans",
      "PCOS and hormonal irregularity",
      "Menstrual problems and pelvic pain",
      "Menopause and perimenopause",
      "Pap smear and cervical screening",
      "Contraception advice and fitting",
    ],
    focus:
      "Dr Dipa Rajiv Sangole is an obstetrician and gynaecologist at Smart Care Polyclinic in Deira, Dubai with 25 years in practice, covering pregnancy care across all three trimesters alongside general gynaecology — periods, pelvic pain, PCOS, menopause and routine cervical screening. Her consultation includes an ultrasound.",
    credentials: ["MBBS", "MD"],
    languages: ["English", "Hindi", "Urdu", "Marathi", "Gujarati"],
  },
  {
    name: "Dr. Amani Elshikh",
    department: "General Practitioner",
    specialty: "General Medicine",
    experience: "10+ yrs",
    photo: "/Team/Dr_amani.jpeg",
    treats: [
      "Everyday illness — fever, cough, throat and chest infections",
      "Stomach and digestive complaints",
      "Diabetes, blood pressure and cholesterol reviews",
      "Thyroid and vitamin deficiency investigation",
      "Health screening and blood panels",
      "Sick leave certificates and medical reports",
    ],
    focus:
      "Dr Amani Elshikh is a general practitioner at Smart Care Polyclinic in Deira, Dubai, seeing the full range of everyday medicine — infections, digestive complaints, tiredness, and the chronic conditions that need regular review. Most visits that begin with a symptom end with the right blood panel rather than a guess.",
    languages: ["English", "Arabic"],
  },
  {
    name: "Dr. Rabia Umar",
    department: "General Practitioner",
    specialty: "GP with Aesthetics Privilege",
    experience: "10+ yrs",
    photo: "/Team/Dr_rabia.jpeg",
    treats: [
      "General practice and everyday illness",
      "Chronic condition reviews and screening",
      "Botox and dermal fillers",
      "Profhilo, Jalupro and skin boosters",
      "Mesotherapy and HydraFacial",
      "Laser hair removal and RF microneedling consultations",
    ],
    focus:
      "Dr Rabia Umar is a general practitioner at Smart Care Polyclinic in Deira, Dubai with an aesthetics privilege, covering both general medicine and the aesthetic list — injectables, skin boosters, facials and device treatments. Every aesthetic plan starts with a consultation about what will and will not help.",
    languages: ["English", "Hindi", "Urdu"],
  },
  {
    name: "Dr. Mehak Muhammad Hanif",
    department: "Internal Medicine",
    specialty: "Internal Medicine Specialist",
    experience: "10+ yrs",
    photo: null,
    credentials: ["MRCP (UK)", "FCPS", "SCE in Endocrinology & Diabetes (UK)"],
    treats: [
      "Doctor-led medical weight loss",
      "Diabetes and pre-diabetes management",
      "High blood pressure and cholesterol",
      "Thyroid disorders",
      "Fatigue and vitamin deficiency investigation",
      "Complex or overlapping chronic conditions",
      "IV infusion therapy assessment",
    ],
    focus:
      "Dr Mehak Muhammad Hanif is an internal medicine specialist at Smart Care Polyclinic in Deira, Dubai, holding MRCP (UK) and FCPS. She leads the clinic's doctor-led weight-loss programme and manages the conditions that sit behind it — diabetes, blood pressure, cholesterol and thyroid — with bloods first, a plan with a target, and a review schedule that covers what happens when treatment stops.",
    languages: ["English", "Hindi", "Urdu", "Basic Arabic"],
  },
  {
    name: "Dr. Shima Elamin",
    department: "Dermatology",
    specialty: "Specialist Dermatologist",
    experience: "10+ yrs",
    photo: "/Team/Dr_shima.png",
    treats: [
      "Acne and acne scarring",
      "Pigmentation and melasma",
      "Eczema, psoriasis and dermatitis",
      "Rosacea and sensitive skin",
      "Hair loss and scalp conditions",
      "Mole and skin lesion checks",
      "RF microneedling, PRP and skin boosters",
      "Botox and dermal fillers",
    ],
    focus:
      "Dr Shima Elamin is a specialist dermatologist at Smart Care Polyclinic in Deira, Dubai, covering medical skin conditions — acne, pigmentation, eczema, rosacea and hair loss — as well as the aesthetic treatments that follow from them. Medical dermatology comes first: a plan that treats the cause before anything cosmetic is offered.",
    languages: ["English", "Arabic"],
  },
  {
    // A therapist rather than a doctor: laser is priced per area, so no
    // consultation fee, and no years-of-experience claim we can stand behind.
    name: "Rhea Espiritu",
    department: "Aesthetics",
    specialty: "Laser & Beauty Therapist",
    experience: "",
    photo: "/Team/Rhea.png",
    treats: [
      "Laser hair removal on the Candela GentleMax Pro",
      "HydraFacial and medical facials",
      "RF microneedling sessions",
      "Patch testing and skin-tone assessment",
      "Course planning and maintenance schedules",
    ],
    focus:
      "Rhea Espiritu is the laser and beauty therapist at Smart Care Polyclinic in Deira, Dubai, delivering laser hair removal on the Candela GentleMax Pro along with the clinic's HydraFacial treatments. Every laser course begins with a skin-tone assessment and a patch test before the first full session.",
    languages: ["English", "Filipino"],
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
