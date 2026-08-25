import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL, NAP, OG_IMAGE } from "@/lib/site";
import { TREATMENT_LIST, bookHref, waHref } from "@/lib/aesthetics-data";
import { TreatmentMenu } from "./treatment-menu";
import { ConcernBrowser } from "./concern-browser";

const TITLE = "Smart Aesthetics in Dubai";
const DESCRIPTION =
  "Doctor-led aesthetic and wellness treatments in Deira, Dubai. Profhilo, Botox, dermal fillers, laser hair removal, RF microneedling and more — DHA-licensed doctors, consultation before every plan.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords:
    "aesthetic clinic Dubai, Profhilo Dubai, Botox Deira, dermal fillers Dubai, laser hair removal Deira, RF microneedling Dubai, HydraFacial Dubai, medical weight loss Dubai",
  alternates: { canonical: "/aesthetics" },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/aesthetics`,
    title: `${TITLE} | Smart Care Polyclinic Dubai`,
    description:
      "Doctor-led aesthetic and wellness treatments in the heart of Dubai — with an honest consultation before every plan.",
    images: OG_IMAGE,
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | Smart Care Polyclinic Dubai`,
    description:
      "Doctor-led aesthetic and wellness treatments in the heart of Dubai — with an honest consultation before every plan.",
  },
};

const WHATSAPP = waHref();

/** The section as a service catalogue, hung off the site-wide clinic node. */
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MedicalBusiness",
      "@id": `${SITE_URL}/aesthetics#service`,
      name: "Smart Aesthetics — Smart Care Polyclinic",
      url: `${SITE_URL}/aesthetics`,
      description: DESCRIPTION,
      medicalSpecialty: "Dermatologic",
      parentOrganization: { "@id": `${SITE_URL}/#clinic` },
      telephone: NAP.telephone,
      address: {
        "@type": "PostalAddress",
        streetAddress: NAP.streetAddress,
        addressLocality: NAP.addressLocality,
        addressRegion: NAP.addressRegion,
        addressCountry: NAP.addressCountry,
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Aesthetic treatments",
        itemListElement: TREATMENT_LIST.map((treatment) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "MedicalProcedure",
            name: treatment.name,
            description: treatment.tagline,
            url: `${SITE_URL}/aesthetics/${treatment.slug}`,
          },
        })),
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/aesthetics#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        {
          "@type": "ListItem",
          position: 2,
          name: "Smart Aesthetics",
          item: `${SITE_URL}/aesthetics`,
        },
      ],
    },
  ],
};

export default function AestheticsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* Hero */}
      <section className="aesthetics-hero" aria-labelledby="hero-title">
        <div className="sa-shell">
          <div className="hero">
            <div className="hero__rule" aria-hidden="true" />
            <div className="hero__glow" aria-hidden="true" />
            <div className="hero__body">
              <p className="eyebrow eyebrow--on-dark eyebrow--wide">
                SMART CARE POLYCLINIC · DEIRA, DUBAI
              </p>
              <h1 className="hero__title" id="hero-title">
                Smart <span className="hero__accent">Aesthetics</span>
              </h1>
              <p className="hero__lede">
                Doctor-led aesthetic and wellness treatments in the heart of
                Dubai — with an honest consultation before every plan.
              </p>
              <div className="hero__actions">
                <Link className="btn btn--primary" href={bookHref()}>
                  Book a consultation
                </Link>
                <a
                  className="btn btn--ghost"
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp us
                </a>
              </div>
              <p className="hero__trust">
                <span>DHA-licensed doctors</span>
                <i aria-hidden="true">◆</i>
                <span>Consultation before every plan</span>
                <i aria-hidden="true">◆</i>
                <span>Honest, realistic advice</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Treatment menu */}
      <section className="treatments" aria-labelledby="menu-title">
        <div className="sa-shell">
          <div className="section-head">
            <p className="eyebrow">THE TREATMENT MENU</p>
            <h2 id="menu-title">Which of these sounds like you?</h2>
            <p>
              You don&apos;t need to know the treatment names — just start with
              the question that feels familiar.
            </p>
          </div>

          <TreatmentMenu />
        </div>
      </section>

      {/* Browse by concern */}
      <section className="concerns" aria-labelledby="concerns-title">
        <div className="sa-shell">
          <div className="concerns__head">
            <p className="eyebrow eyebrow--on-dark">NOT SURE WHERE TO START?</p>
            <h2 id="concerns-title">Browse by what&apos;s bothering you</h2>
          </div>

          <ConcernBrowser />
        </div>
      </section>

      {/* Closing call to action */}
      <section className="closing" aria-labelledby="closing-title">
        <div className="closing__inner">
          <div className="closing__mark" aria-hidden="true" />
          <h2 id="closing-title">Every plan starts with a conversation</h2>
          <p>
            A doctor assesses your skin and goals first, then recommends only
            what&apos;s suitable — sometimes that&apos;s a single treatment,
            sometimes none at all.
          </p>
          <div className="closing__actions">
            <Link className="btn btn--primary" href={bookHref()}>
              Book appointment
            </Link>
            <a
              className="btn btn--outline"
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
