// Single source of truth for site configuration
// All URLs, NAP data, and constants must be imported from here

export const SITE_URL = "https://www.smartcareclinic.ae";
export const SITE_NAME = "Smart Care Polyclinic Dubai";
export const SITE_DESCRIPTION =
  "DHA-licensed doctors in Deira Dubai offering AI-powered diagnostics, GP consultations, dentistry, and gynecology. Health packages from AED 199. Book online today.";

/**
 * Default social-share image. Pages that declare their own `openGraph` block
 * replace the parent's entirely, so each one has to spread this back in or it
 * ships without an image.
 */
export const OG_IMAGE = [
  {
    url: `${SITE_URL}/smartCare_hero.jpg`,
    width: 1200,
    height: 630,
    alt: SITE_NAME,
  },
];

export const NAP = {
  name: "Smart Care Polyclinic LLC",
  streetAddress: "29 Doha Centre, Al Maktoum Rd",
  addressLocality: "Deira",
  addressRegion: "Dubai",
  addressCountry: "AE",
  postalCode: "", // No postal code for UAE
  telephone: "+971 (0)4 379 3562",
  telephoneE164: "+97143793562",
  email: "smart@smcare.ae",
  mohLicense: "22DBHWV4-220925",
  geo: {
    latitude: 25.2639858,
    longitude: 55.3163129,
  },
  openingHours: [
    { days: "Mo-Th", opens: "08:00", closes: "22:00" },
    { days: "Fr", opens: "13:00", closes: "21:00" },
    { days: "Sa", opens: "08:00", closes: "22:00" },
    { days: "Su", opens: "12:00", closes: "20:00" },
  ],
  // Schema.org format
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"],
      opens: "08:00",
      closes: "22:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Friday"],
      opens: "13:00",
      closes: "21:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday"],
      opens: "08:00",
      closes: "22:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Sunday"],
      opens: "12:00",
      closes: "20:00",
    },
  ],
} as const;

export const SOCIAL = {
  facebook: "https://facebook.com/profile.php?id=61579755227282",
  instagram: "https://instagram.com/smartcareclinic.ae",
  tiktok: "https://tiktok.com/@smartcareclinic.ae",
} as const;

export const STATIC_BLOGS = [
  {
    slug: "blog_one",
    title: "Can AI Really Diagnose Me? The Future of Healthcare at Smart Care Polyclinic",
    description:
      "Is AI safe for medical diagnosis? At Smart Care Polyclinic in Deira, we combine advanced AI technology with expert human doctors for 100% accuracy.",
    image: "/smartcare_blog1.jpg",
  },
  {
    slug: "blog_two",
    title: "Why Am I So Tired? 5 Medical Reasons (And Where to Get Tested in Deira)",
    description:
      "Sleeping 8 hours but still tired? It might be Anemia or Thyroid issues. Visit Smart Care Polyclinic in Deira for a rapid investigation blood test.",
    image: "/blog_two.jpg",
  },
  {
    slug: "blog_three",
    title: "Is It a Cold, the Flu, or Allergies? A Guide by Smart Care Polyclinic",
    description:
      "Woke up sick? Use our symptom guide to tell the difference. If you need help, our GP doctors at Smart Care Polyclinic Deira are ready to see you.",
    image: "/blog_three.jpg",
  },
  {
    slug: "blog_four",
    title: "Vitamin D Deficiency in Dubai: The Sun Paradox",
    description:
      "Living in sunny Dubai but still Vitamin D deficient? Learn why this happens and get tested at Smart Care Polyclinic in Deira.",
    image: "/blog_four.jpg",
  },
  {
    slug: "blog_five",
    title: "Your Skin is Your Body's Billboard",
    description:
      "Persistent skin issues may signal internal health problems. Our GP doctors at Smart Care Polyclinic Deira can find the root cause.",
    image: "/blog_five.jpg",
  },
] as const;

// Real departments (not placeholder)
export const DEPARTMENTS = [
  "General Practitioner",
  "Obstetrics and Gynaecology",
  "Dentistry",
] as const;
