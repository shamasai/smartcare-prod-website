/**
 * Health check and lab panel packages.
 *
 * These prices and inclusions used to live inside the JSX of
 * components/health-packages.jsx, which meant they could not be read by the
 * page's metadata, its structured data, or the WhatsApp deep links — so a
 * price change had to be made in markup and was invisible to everything else.
 *
 * Booking these goes through WhatsApp or the phone, not the appointment form:
 * the form's "Health Package" and "Lab / IV Infusion" tabs are informational
 * and send people to WhatsApp anyway, because a package booking needs the
 * clinic to hold a room and a nurse. The CTAs here reflect that rather than
 * routing through a form that cannot complete the booking.
 */

export type PackageCategory = "health" | "lab" | "pregnancy";

/**
 * A priced variant of a package.
 *
 * The trimester packages are sold as a set of choices rather than one price —
 * with or without the NT scan, with or without the anomaly scan — so the page
 * has to show all of them. A single `priceAED` would have to pick one and
 * misrepresent the rest.
 */
export interface PackageOption {
  label: string;
  priceAED: number;
}

export interface ClinicPackage {
  slug: string;
  name: string;
  category: PackageCategory;
  /** AED. For a tiered package this is the lowest option — the "from" price. */
  priceAED: number;
  /** Struck-through price, only where the clinic advertises one. */
  wasAED?: number;
  /** Priced variants, cheapest last as the creative lists them. */
  options?: PackageOption[];
  /** Whether Tabby/Tamara instalments are advertised for this package. */
  installments?: boolean;
  /** Extra grouped detail — scans, tests, counselling — for the detail page. */
  sections?: { title: string; items: string[] }[];
  /** One sentence, used on the card and in the schema description. */
  description: string;
  /** Two or three sentences for the package's own page. */
  longDescription: string;
  /** Who the bundle is aimed at. Plain language, no diagnosis claims. */
  suitFor: string;
  /** What the bundle contains, as printed on the card. */
  includes: string[];
  /** Search-intent keywords for this package's page. */
  keywords: string[];
  /** ISO date; feeds the sitemap's lastModified. */
  lastUpdated: string;
  /** Headline count shown above the list on the health cards. */
  parameterCount?: string;
  /** Short line under the card title — coverage or the weeks it spans. */
  scope?: string;
  /** Card image, for the three health packages only. */
  image?: "one" | "two" | "three";
}

/** Written once here — every package's lastUpdated moves together for now. */
const REVIEWED = "2026-08-25";

export const HEALTH_PACKAGES: ClinicPackage[] = [
  {
    slug: "smart-essential-health",
    name: "Smart Essential Health",
    category: "health",
    priceAED: 179,
    description:
      "A general screen of 59 parameters with a doctor consultation to go through the results.",
    parameterCount: "59 Parameters",
    longDescription:
      "Smart Essential Health is our entry-level screen: 59 parameters covering blood count, cholesterol, liver and kidney function, with a general consultation to go through what comes back. It is the package to start with if you have not had bloods done in a while and want a baseline rather than an investigation of a specific symptom.",
    suitFor:
      "Adults wanting a routine baseline check. If you have a particular symptom — persistent tiredness, hair loss, high blood sugar — one of the targeted lab panels may fit better, and reception can point you at the right one.",
    keywords: [
      "health package dubai",
      "basic health checkup dubai",
      "blood test package deira",
      "health screening dubai price",
    ],
    lastUpdated: REVIEWED,
    includes: [
      "General Consultation",
      "Complete Blood Count",
      "Lipid Profile",
      "Liver Function Test",
      "Renal Function Test",
    ],
    image: "one",
  },
  {
    slug: "smart-total-health",
    name: "Smart Total Health",
    category: "health",
    priceAED: 299,
    description:
      "67 tests covering vitamins, iron, diabetes and thyroid in a single visit.",
    parameterCount: "67 Tests included",
    longDescription:
      "Smart Total Health widens the screen to 67 tests, adding vitamin levels, an iron deficiency profile, diabetes screening and a full thyroid profile to the standard blood work. It covers the deficiencies and metabolic markers that a basic panel leaves out.",
    suitFor:
      "Anyone wanting more than a baseline — particularly if tiredness, weight change or low mood has been going on and you would rather check several common causes at once.",
    keywords: [
      "full health checkup dubai",
      "thyroid and vitamin test dubai",
      "health package deira",
      "67 test package dubai",
    ],
    lastUpdated: REVIEWED,
    includes: [
      "Vitamin Screening",
      "Iron Deficiency Profile",
      "Diabetes Screening",
      "Thyroid Profile",
    ],
    image: "two",
  },
  {
    slug: "smart-extra-health",
    name: "Smart Extra Health",
    category: "health",
    priceAED: 339,
    description:
      "79 tests including cardiac risk, hormones and urine analysis for a fuller picture.",
    parameterCount: "79 Tests included",
    longDescription:
      "Smart Extra Health is the widest of the three at 79 tests, adding advanced cardiac risk markers, a hormonal profile, electrolytes and urine analysis on top of everything in the Total package.",
    suitFor:
      "Adults wanting the fullest picture in one visit, or anyone with a family history of cardiac or hormonal conditions who wants those markers included rather than added later.",
    keywords: [
      "comprehensive health checkup dubai",
      "full body checkup dubai price",
      "cardiac screening package dubai",
      "hormone test dubai",
    ],
    lastUpdated: REVIEWED,
    includes: [
      "Advanced Cardiac Risk",
      "Hormonal Profile",
      "Electrolytes",
      "Urine Analysis",
    ],
    image: "three",
  },
];

export const LAB_PACKAGES: ClinicPackage[] = [
  {
    slug: "fatigue-panel",
    name: "Fatigue Panel",
    category: "lab",
    priceAED: 299,
    description:
      "Identify nutritional and metabolic causes of chronic tiredness and fatigue.",
    longDescription:
      "The Fatigue Panel checks the deficiencies and metabolic causes that most often sit behind persistent tiredness — B12, vitamin D, ferritin, iron, magnesium, thyroid function and blood sugar. It is a targeted panel rather than a general screen.",
    suitFor:
      "Anyone tired despite sleeping normally. Fatigue has many causes and bloods do not explain all of them, so the results are a starting point for a conversation with a doctor, not a diagnosis on their own.",
    keywords: [
      "fatigue blood test dubai",
      "tiredness test deira",
      "vitamin b12 ferritin test dubai",
      "why am i always tired dubai",
    ],
    lastUpdated: REVIEWED,
    includes: [
      "Vitamin B12",
      "Vitamin D",
      "Ferritin",
      "Magnesium",
      "Iron",
      "HbA1c",
      "TIBC",
      "TSH",
    ],
  },
  {
    slug: "diabetic-panel",
    name: "Diabetic Panel",
    category: "lab",
    priceAED: 99,
    description:
      "Assess blood sugar regulation and monitor diabetes risk factors effectively.",
    longDescription:
      "The Diabetic Panel covers blood sugar regulation — fasting glucose and HbA1c — alongside a lipid panel, urinalysis and a full blood count, so both sugar control and the risk factors that travel with it are looked at together.",
    suitFor:
      "Anyone monitoring diagnosed diabetes, or with a family history or risk factors who wants their sugar control checked.",
    keywords: [
      "diabetes test dubai",
      "hba1c test dubai price",
      "blood sugar test deira",
      "diabetic screening dubai",
    ],
    lastUpdated: REVIEWED,
    includes: [
      "Lipid Panel",
      "Urinalysis",
      "Glucose",
      "HbA1c",
      "CBC (Complete Blood Count)",
    ],
  },
  {
    slug: "hair-loss-panel",
    name: "Hair Loss Panel",
    category: "lab",
    priceAED: 369,
    description:
      "Investigate deficiencies and hormonal imbalances affecting hair health.",
    longDescription:
      "The Hair Loss Panel looks for the deficiencies and hormonal imbalances that commonly contribute to shedding — vitamin D, B12, ferritin, iron, zinc, testosterone and a thyroid profile.",
    suitFor:
      "Anyone noticing increased shedding or thinning. Identifying a treatable cause before starting any hair treatment is what changes the plan — and sometimes the answer is that no treatment is needed.",
    keywords: [
      "hair loss blood test dubai",
      "hair fall test deira",
      "ferritin test hair loss dubai",
      "hair loss causes test dubai",
    ],
    lastUpdated: REVIEWED,
    includes: [
      "Vitamin D",
      "Vitamin B12",
      "Ferritin",
      "Iron",
      "Zinc",
      "Testosterone",
      "Thyroid Profile",
    ],
  },
  {
    slug: "well-man-panel",
    name: "Well Man Panel",
    category: "lab",
    priceAED: 399,
    description:
      "Comprehensive health assessment tailored for men's general wellness.",
    longDescription:
      "The Well Man Panel is a men's general wellness assessment: a consultation, lipid panel, vitamin D, PSA, testosterone, uric acid and HbA1c — the markers most worth reviewing periodically.",
    suitFor:
      "Men wanting a periodic check across cardiovascular, metabolic and prostate markers in one appointment, with a doctor to interpret the results.",
    keywords: [
      "well man package dubai",
      "men health checkup dubai",
      "psa test dubai price",
      "testosterone test deira",
    ],
    lastUpdated: REVIEWED,
    includes: [
      "Consultation",
      "Lipid Panel",
      "Vitamin D",
      "PSA (Prostate)",
      "Testosterone",
      "Uric Acid",
      "HbA1c",
    ],
  },
  {
    slug: "well-woman-panel",
    name: "Well Woman Panel",
    category: "lab",
    priceAED: 699,
    description:
      "Comprehensive health assessment tailored for women's specific needs.",
    longDescription:
      "The Well Woman Panel combines a consultation with vitamin C and D, ferritin, iron, thyroid function and a Pap smear — covering both the common deficiencies and routine cervical screening in a single visit.",
    suitFor:
      "Women wanting routine screening and a deficiency check together, including a Pap smear without booking it as a separate appointment.",
    keywords: [
      "well woman package dubai",
      "women health checkup dubai",
      "pap smear dubai price",
      "women blood test deira",
    ],
    lastUpdated: REVIEWED,
    includes: [
      "Consultation",
      "Vitamin C",
      "Vitamin D",
      "Ferritin",
      "Iron",
      "TSH",
      "Pap Smear",
    ],
  },
  {
    slug: "essential-vitamins",
    name: "Essential Vitamins",
    category: "lab",
    priceAED: 129,
    description:
      "Check levels of key vitamins vital for immunity and energy.",
    longDescription:
      "Essential Vitamins is the shortest panel here: vitamin D, vitamin B12 and a complete blood count. It answers the two deficiency questions that come up most often in Dubai without the cost of a wider screen.",
    suitFor:
      "Anyone wanting to check the common deficiencies quickly — vitamin D in particular is worth checking here, where indoor daytime hours make deficiency common despite the sunshine.",
    keywords: [
      "vitamin d test dubai",
      "vitamin b12 test dubai price",
      "vitamin test deira",
      "vitamin deficiency test dubai",
    ],
    lastUpdated: REVIEWED,
    includes: ["Vitamin D", "Vitamin B12", "CBC (Complete Blood Count)"],
  },
  {
    slug: "obstetrics-panel",
    name: "Obstetrics Panel",
    category: "lab",
    priceAED: 349,
    description:
      "Essential screening to monitor maternal and fetal health during pregnancy.",
    longDescription:
      "The Obstetrics Panel is the routine antenatal screen: blood count and grouping, HBsAg, HIV 1/2, rubella immunity, a Coombs test, syphilis screening and urinalysis.",
    suitFor:
      "Women who are pregnant or planning to be, as part of antenatal care with our obstetrics and gynaecology team.",
    keywords: [
      "pregnancy blood test dubai",
      "antenatal screening dubai",
      "obstetrics panel deira",
      "pregnancy test package dubai",
    ],
    lastUpdated: REVIEWED,
    includes: [
      "CBC & Blood",
      "HBsAg",
      "HIV 1/2",
      "Rubella",
      "Coombs Test",
      "Syphilis Test",
      "Urinalysis",
    ],
  },
  {
    slug: "stress-burnout",
    name: "Stress Burnout",
    category: "lab",
    priceAED: 249,
    description:
      "Evaluate the body's physiological response to chronic stress.",
    longDescription:
      "The Stress Burnout panel measures the body's physiological response to sustained stress — cortisol alongside B12, magnesium, HbA1c, a full thyroid profile and blood count, since thyroid and deficiency problems can present much like burnout.",
    suitFor:
      "Anyone running on empty for months rather than days. It is useful precisely because it separates burnout from the thyroid and deficiency causes that look identical from the outside.",
    keywords: [
      "cortisol test dubai",
      "stress test blood dubai",
      "burnout blood test deira",
      "thyroid cortisol panel dubai",
    ],
    lastUpdated: REVIEWED,
    includes: [
      "Cortisol",
      "Vitamin B12",
      "HbA1c",
      "Magnesium",
      "Thyroid Profile (T3, T4, TSH)",
      "CBC",
    ],
  },
  {
    slug: "cardiac-panel",
    name: "Cardiac Panel",
    category: "lab",
    priceAED: 299,
    description:
      "Analyse heart health and risk factors for cardiovascular disease.",
    longDescription:
      "The Cardiac Panel covers cardiovascular risk: a lipid panel, liver and renal function, HbA1c, magnesium, inflammatory markers (ESR and hs-CRP), a blood count and an ECG.",
    suitFor:
      "Adults with a family history of heart disease, or anyone wanting their cardiovascular risk markers reviewed. It assesses risk factors — it is not an emergency assessment. Chest pain needs urgent care, not an appointment.",
    keywords: [
      "cardiac screening dubai",
      "heart check up dubai price",
      "ecg test deira",
      "cholesterol test dubai",
    ],
    lastUpdated: REVIEWED,
    includes: [
      "Lipid Panel",
      "LFT & Renal",
      "HbA1c",
      "Magnesium",
      "ECG",
      "ESR & hs-CRP",
      "CBC",
    ],
  },
];

/**
 * Pregnancy packages, transcribed from the clinic's own creatives.
 *
 * Three of these are tiered: the NT scan and the 20-week anomaly scan can be
 * included or left out, and each combination has its own price. `priceAED` is
 * the cheapest option so any "from" figure stays honest, and `options` carries
 * the full set so the page shows every choice rather than implying one price
 * fits all.
 */
export const PREGNANCY_PACKAGES: ClinicPackage[] = [
  {
    slug: "first-trimester-pregnancy-package",
    name: "1st Trimester Pregnancy Package",
    category: "pregnancy",
    priceAED: 999,
    wasAED: 1499,
    installments: true,
    description:
      "Complete early pregnancy care to the 12th week — four consultations, three ultrasounds and the first-trimester blood screen.",
    longDescription:
      "The 1st Trimester Pregnancy Package covers early pregnancy from confirmation to the end of the twelfth week: four consultations at around the 3rd, 6th, 9th and 12th weeks, three ultrasounds, and the blood work routinely done in the first trimester — blood count, hepatitis B, HIV, rubella immunity, an indirect Coombs test, syphilis screening, thyroid function and urinalysis.",
    suitFor:
      "Anyone who has just had a positive test and would rather have their early pregnancy care arranged as one package than booked appointment by appointment.",
    keywords: [
      "first trimester package dubai",
      "pregnancy package dubai price",
      "early pregnancy care deira",
      "antenatal package dubai",
    ],
    scope: "Up to 12 weeks",
    lastUpdated: REVIEWED,
    includes: [
      "4x Consultations — confirmation, 6th, 9th and 12th week",
      "3x Ultrasound",
      "Complete Blood Count with Differential",
      "Hepatitis B Surface Antigen (HBsAg)",
      "HIV 1 Antigen + HIV 1 & 2 Antibodies",
      "Rubella IgG",
      "Coombs Antihuman Globulin Test (Indirect)",
      "Syphilis Test (VDRL / RPR / ART)",
      "Thyroid Function Test",
      "Urinalysis",
    ],
    sections: [
      {
        title: "Consultations & scans",
        items: [
          "4x consultations — 3rd week confirmation, then 6th, 9th and 12th week",
          "3x ultrasound",
        ],
      },
      {
        title: "Blood investigations",
        items: [
          "Complete Blood Count with Differential",
          "Hepatitis B Surface Antigen (HBsAg)",
          "HIV 1 Antigen + HIV 1 & 2 Antibodies",
          "Rubella IgG",
          "Coombs Antihuman Globulin Test (Indirect)",
          "Syphilis Test (VDRL / RPR / ART)",
        ],
      },
      {
        title: "Hormone & urine tests",
        items: ["Thyroid Function Test", "Urinalysis"],
      },
    ],
  },
  {
    slug: "second-trimester-pregnancy-package",
    name: "2nd Trimester Package",
    category: "pregnancy",
    priceAED: 1199,
    installments: true,
    options: [
      { label: "With both scans", priceAED: 1999 },
      { label: "Without NT scan / double marker", priceAED: 1599 },
      { label: "Without anomaly scan", priceAED: 1599 },
      { label: "Without any scans", priceAED: 1199 },
    ],
    description:
      "Weeks 13 to 28 — five consultations, three ultrasounds and second-trimester screening, with or without the NT and anomaly scans.",
    longDescription:
      "The 2nd Trimester Package covers weeks 13 to 28: five doctor consultations, three ultrasounds, and the screening usually done across this stretch — blood count, thyroid and urine tests with the double marker at the 13th week, the detailed anomaly scan at the 20th, and the glucose tolerance test with a further blood panel at the 24th. The scans can be included or left out, and each combination has its own price.",
    suitFor:
      "Anyone entering the second trimester who would rather have the whole stretch arranged as one package. Which scan combination suits you is a conversation with the doctor, not a decision you need to make before calling.",
    keywords: [
      "second trimester package dubai",
      "anomaly scan dubai price",
      "nt scan dubai",
      "pregnancy package deira",
    ],
    scope: "13 to 28 weeks",
    lastUpdated: REVIEWED,
    includes: [
      "5x Doctor's Consultation",
      "3x Ultrasound",
      "1x NT Scan — 13th week",
      "1x Detailed Anomaly Scan — 20th week",
      "1x CBC, TSH, Urine Analysis & Culture — 13th week",
      "1x Double Marker with NT Scan — 13th week",
      "1x OGTT — 24th week",
      "1x CBC, Vitamin D, Ferritin — 24th week",
    ],
    sections: [
      {
        title: "Consultations & scans",
        items: [
          "5x doctor's consultation",
          "3x ultrasound",
          "1x NT scan — 13th week",
          "1x detailed anomaly scan — 20th week",
        ],
      },
      {
        title: "Tests",
        items: [
          "13th week: CBC, TSH, urine analysis & culture",
          "13th week: double marker with NT scan",
          "24th week: OGTT (glucose tolerance test)",
          "24th week: CBC, vitamin D, ferritin",
        ],
      },
    ],
  },
  {
    slug: "second-third-trimester-combo-package",
    name: "2nd + 3rd Trimester Combo Package",
    category: "pregnancy",
    priceAED: 1599,
    options: [
      { label: "With both scans", priceAED: 2499 },
      { label: "Without NT scan / double marker", priceAED: 2099 },
      { label: "Without anomaly scan", priceAED: 2099 },
      { label: "Without any scans", priceAED: 1599 },
    ],
    description:
      "Weeks 13 to 38 in one package — nine consultations, six scans, trimester screening and birth-preparation counselling.",
    longDescription:
      "The combo package runs from the 13th week to the 38th: nine doctor consultations, six ultrasounds and scans including the NT scan at 13 weeks and the anomaly scan at 20, blood and urine screening at the 13th, 24th and 32nd weeks, GBS screening at 35 weeks, and counselling on labour signs, birth planning, breastfeeding and newborn care. As with the second-trimester package, the scans can be included or left out and each combination is priced separately.",
    suitFor:
      "Anyone who wants the second and third trimesters arranged together rather than booked as two packages, and who would rather have the birth-preparation counselling built in.",
    keywords: [
      "pregnancy package dubai",
      "antenatal package deira",
      "full pregnancy care dubai price",
      "maternity package dubai",
    ],
    scope: "13 to 38 weeks",
    lastUpdated: REVIEWED,
    includes: [
      "9x Doctor's Consultation",
      "6x Ultrasounds / scans",
      "1x NT Scan — 13th week",
      "1x Anomaly Scan — 20th week",
      "13th week: CBC, TSH, Urine Analysis & Culture + Double Marker",
      "24th week: OGTT + CBC, Vitamin D, Ferritin",
      "32nd week: CBC + urine tests",
      "35th week: GBS screening",
      "Counselling on labour signs, birth planning, breastfeeding and newborn care",
    ],
    sections: [
      {
        title: "Consultations & scans",
        items: [
          "9x doctor's consultation",
          "6x ultrasounds / scans",
          "1x NT scan — 13th week",
          "1x anomaly scan — 20th week",
        ],
      },
      {
        title: "Tests",
        items: [
          "13th week: CBC, TSH, urine analysis & culture, plus double marker",
          "24th week: OGTT, plus CBC, vitamin D and ferritin",
          "32nd week: CBC and urine tests",
          "35th week: GBS screening",
        ],
      },
      {
        title: "Counselling",
        items: [
          "Labour signs and birth planning",
          "Breastfeeding and newborn care",
        ],
      },
    ],
  },
  {
    slug: "third-trimester-pregnancy-package",
    name: "Complete Third Trimester Package",
    category: "pregnancy",
    priceAED: 1099,
    wasAED: 1599,
    installments: true,
    description:
      "Third-trimester monitoring and delivery preparation — four consultations, three growth scans, screening and birth counselling.",
    longDescription:
      "The Complete Third Trimester Package covers monitoring and delivery preparation: four doctor consultations, three baby growth ultrasounds, blood count and urine tests at the 32nd week, GBS screening at the 35th, and counselling on the signs of labour, birth planning, breastfeeding and newborn care.",
    suitFor:
      "Anyone in the last trimester who wants growth monitoring, the routine third-trimester screening and birth preparation arranged as one package.",
    keywords: [
      "third trimester package dubai",
      "growth scan dubai price",
      "gbs test dubai",
      "delivery preparation package deira",
    ],
    scope: "Third trimester to delivery",
    lastUpdated: REVIEWED,
    includes: [
      "4x Doctor's Consultation",
      "3x Baby Growth Ultrasound",
      "1x Blood (CBC) & Urine Tests — 32nd week",
      "1x GBS Test (vaginal infection screening) — 35th week",
      "Counselling on labour signs, birth planning, breastfeeding and newborn care",
    ],
    sections: [
      {
        title: "Consultations & scans",
        items: ["4x doctor's consultation", "3x baby growth ultrasound"],
      },
      {
        title: "Tests",
        items: [
          "32nd week: blood (CBC) and urine tests",
          "35th week: GBS test (vaginal infection screening)",
        ],
      },
      {
        title: "Counselling",
        items: [
          "Signs of labour and birth planning",
          "Breastfeeding and newborn care education",
        ],
      },
    ],
  },
];

export const ALL_PACKAGES: ClinicPackage[] = [
  ...HEALTH_PACKAGES,
  ...PREGNANCY_PACKAGES,
  ...LAB_PACKAGES,
];

/** The cheapest package on the page — used in the meta description. */
export const PACKAGE_PRICE_FROM: number = Math.min(
  ...ALL_PACKAGES.map((pkg) => pkg.priceAED),
);

export const PACKAGE_SLUGS: string[] = ALL_PACKAGES.map((pkg) => pkg.slug);

export function getPackage(slug: string): ClinicPackage | undefined {
  return ALL_PACKAGES.find((pkg) => pkg.slug === slug);
}

export function packageHref(slug: string): string {
  return `/packages/${slug}`;
}

/** Whether a doctor consultation is part of the bundle, read from `includes`. */
export function includesConsultation(pkg: ClinicPackage): boolean {
  return pkg.includes.some((item) => /consultation/i.test(item));
}


/** The card's line under the title: weeks covered, parameters, or test count. */
export function packageScope(pkg: ClinicPackage): string {
  if (pkg.scope) return pkg.scope;
  if (pkg.parameterCount) return pkg.parameterCount;
  return `${pkg.includes.length} tests included`;
}

/**
 * The saving, only where the clinic actually advertises a previous price.
 * Never inferred from a "SAVE 30%" badge — that would be inventing a number.
 */
export function packageSaving(pkg: ClinicPackage): number | null {
  if (!pkg.wasAED || pkg.wasAED <= pkg.priceAED) return null;
  return pkg.wasAED - pkg.priceAED;
}

/** The three lines a card leads with, then the rest as a quiet footnote. */
export function packageHighlights(pkg: ClinicPackage, count = 3): string[] {
  return pkg.includes.slice(0, count);
}

export function packageRest(pkg: ClinicPackage, count = 3): string[] {
  return pkg.includes.slice(count);
}

export function packageSeoTitle(pkg: ClinicPackage): string {
  // "From AED 1,199" for tiered packages — a flat figure in the title would
  // be wrong for three of the four options and read as a bait price.
  const price = priceLabel(pkg);
  return `${pkg.name} in Dubai | ${
    price.charAt(0).toUpperCase() + price.slice(1)
  }, Deira`;
}

const META_DESCRIPTION_LIMIT = 155;

/**
 * Built rather than written: the price is the part of a package listing people
 * scan for, and a hand-typed one would go stale the day it changes here.
 */
export function packageMetaDescription(pkg: ClinicPackage): string {
  const base = `${pkg.name} at Smart Care Polyclinic, Deira, Dubai — ${
    pkg.description.charAt(0).toLowerCase() + pkg.description.slice(1)
  }`;
  const price = priceLabel(pkg);
  const full = `${base.replace(/\.$/, "")}. ${
    price.charAt(0).toUpperCase() + price.slice(1)
  }.`;

  return full.length <= META_DESCRIPTION_LIMIT
    ? full
    : `${pkg.name} in Deira, Dubai. ${price} at Smart Care Polyclinic — DHA-licensed. Book on WhatsApp or by phone.`;
}

export interface PackageFaq {
  question: string;
  answer: string;
}

/**
 * The FAQs for a package page.
 *
 * Every answer is derived from the record above — price, inclusions, whether a
 * consultation is bundled — rather than written per package. That keeps the
 * FAQPage schema truthful by construction: there is no sentence here that can
 * contradict the card, because both read the same fields.
 */
export function packageFaqs(pkg: ClinicPackage): PackageFaq[] {
  const consultation = includesConsultation(pkg);

  return [
    {
      question: `What is included in the ${pkg.name}?`,
      answer: `The ${pkg.name} includes ${pkg.includes.join(", ")}.${
        pkg.parameterCount ? ` That is ${pkg.parameterCount.toLowerCase()}.` : ""
      }`,
    },
    {
      question: `How much does the ${pkg.name} cost in Dubai?`,
      answer: pkg.options?.length
        ? `The ${pkg.name} is priced by which scans you include: ${pkg.options
            .map((option) => `${option.label.toLowerCase()} AED ${option.priceAED.toLocaleString("en-AE")}`)
            .join("; ")}. The price is confirmed before anything is booked.`
        : `The ${pkg.name} is AED ${pkg.priceAED.toLocaleString("en-AE")} at Smart Care Polyclinic in Deira, Dubai. The price is confirmed before anything is taken.`,
    },
    {
      question: `Does the ${pkg.name} include a doctor consultation?`,
      answer: consultation
        ? `Yes — a consultation is part of this package, so a DHA-licensed doctor goes through the results with you.`
        : `A consultation is not bundled into this package. You can book one separately, and we would usually suggest it if anything in the results needs explaining.`,
    },
    {
      question: `How do I book the ${pkg.name}?`,
      answer: `By WhatsApp or phone rather than the online form, so the clinic can hold a room and a nurse for your slot. We are at 29 Doha Centre, Al Maktoum Rd, Deira, Dubai.`,
    },
  ];
}

/** Two other packages to offer at the bottom of a package's page. */
export function relatedPackages(pkg: ClinicPackage, limit = 3): ClinicPackage[] {
  const sameCategory = ALL_PACKAGES.filter(
    (other) => other.slug !== pkg.slug && other.category === pkg.category,
  );
  const rest = ALL_PACKAGES.filter(
    (other) => other.slug !== pkg.slug && other.category !== pkg.category,
  );

  return [...sameCategory, ...rest].slice(0, limit);
}

/**
 * What reception sees in WhatsApp — the package by name and price, so the
 * enquiry needs no follow-up question to identify.
 */
export function packageEnquiryTopic(pkg: ClinicPackage): string {
  return `the ${pkg.name} (${priceLabel(pkg)})`;
}

/**
 * "AED 179" for a fixed package, "from AED 1,199" for a tiered one.
 *
 * A tiered package quoted as a single figure would be wrong whichever option
 * you picked, so the "from" is not padding — it is the only honest form.
 */
export function priceLabel(pkg: ClinicPackage): string {
  const amount = pkg.priceAED.toLocaleString("en-AE");
  return pkg.options?.length ? `from AED ${amount}` : `AED ${amount}`;
}
