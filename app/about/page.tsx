import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Award, Building, Globe, Users } from "lucide-react";
import aboutSideImage from "@/public/Banners/aboutUs.jpg";
import { SITE_URL, SITE_NAME, NAP, OG_IMAGE } from "@/lib/site";
import { whatsappHref } from "@/lib/whatsapp";

const DESCRIPTION =
  "Smart Care Polyclinic is a new-generation medical centre in Deira, Dubai — DHA-licensed doctors, AI-assisted diagnostics and honest, transparent care.";

export const metadata: Metadata = {
  // The root layout appends "| Smart Care Polyclinic Dubai" — repeating it here
  // produced the site name twice in the tab and in search results.
  title: "About Us",
  description: DESCRIPTION,
  alternates: { canonical: "/about" },
  openGraph: {
    title: `About Us | ${SITE_NAME}`,
    description: DESCRIPTION,
    url: `${SITE_URL}/about`,
    type: "website",
    images: OG_IMAGE,
  },
};

/** The SMART acronym, as the clinic defines it. */
const VALUES = [
  {
    letter: "S",
    name: "Service Excellence",
    desc: "Delivering outstanding care in every patient interaction.",
  },
  {
    letter: "M",
    name: "Modern Innovation",
    desc: "Using AI and technology for smarter healthcare.",
  },
  {
    letter: "A",
    name: "Accountability",
    desc: "Acting with integrity and transparency.",
  },
  {
    letter: "R",
    name: "Respect & Compassion",
    desc: "Caring for every person with empathy.",
  },
  {
    letter: "T",
    name: "Trust",
    desc: "Building lasting confidence through consistent quality.",
  },
];

const PILLARS = [
  {
    Icon: Award,
    name: "Patient-centric excellence",
    desc: "Consistently high satisfaction ratings through compassionate, personalised care.",
  },
  {
    Icon: Users,
    name: "AI-powered healthcare",
    desc: "Artificial intelligence for faster consultations, sharper diagnostics and personalised treatment.",
  },
  {
    Icon: Building,
    name: "State-of-the-art facility",
    desc: "Modern rooms and current-generation medical technology across every department.",
  },
  {
    Icon: Globe,
    name: "International team",
    desc: "Doctors trained at prestigious institutions worldwide, practising under DHA licence.",
  },
];

const WHATSAPP = whatsappHref({ path: "/about" });

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${SITE_URL}/about#about`,
      url: `${SITE_URL}/about`,
      name: `About ${SITE_NAME}`,
      description: DESCRIPTION,
      about: { "@id": `${SITE_URL}/#clinic` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/about#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        {
          "@type": "ListItem",
          position: 2,
          name: "About Us",
          item: `${SITE_URL}/about`,
        },
      ],
    },
  ],
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* Hero + facts */}
      <section className="about-body" aria-labelledby="about-title">
        <div className="sa-shell sa-shell--narrow">
          <div className="hero">
            <div className="hero__rule" aria-hidden="true" />
            <div className="hero__glow" aria-hidden="true" />
            <div className="hero__body">
              <p className="eyebrow eyebrow--on-dark eyebrow--wide">
                SMART CARE POLYCLINIC · DEIRA, DUBAI
              </p>
              <h1 className="hero__title" id="about-title">
                Smart healthcare, <span className="hero__accent">honestly delivered</span>
              </h1>
              <p className="hero__lede">
                A new-generation medical centre in Dubai that pairs clinical
                excellence with artificial intelligence — for faster, more
                accurate and more connected care.
              </p>
              <div className="hero__actions">
                <Link className="btn btn--primary" href="/appointments/book">
                  Book an appointment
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
                <span>Multi-specialty under one roof</span>
                <i aria-hidden="true">◆</i>
                <span>Transparent pricing</span>
              </p>
            </div>
          </div>

          {/* The practical facts, straight from lib/site.ts so they cannot
              drift from the footer, the contact page or the schema. */}
          <div className="stat-strip">
            <div className="stat">
              <div className="stat__label">WHERE WE ARE</div>
              <div className="stat__value">
                {NAP.streetAddress}, {NAP.addressLocality}
              </div>
            </div>
            <div className="stat">
              {/* Deliberately not a single range — Friday and Sunday differ
                  in lib/site.ts, and the contact page carries the full table. */}
              <div className="stat__label">OPEN</div>
              <div className="stat__value">Seven days a week</div>
            </div>
            <div className="stat">
              <div className="stat__label">CALL US</div>
              <div className="stat__value">{NAP.telephone}</div>
            </div>
            <div className="stat">
              <div className="stat__label">MOH LICENCE</div>
              <div className="stat__value">{NAP.mohLicense}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="about-section" aria-labelledby="story-title">
        <div className="sa-shell sa-shell--narrow story">
          <div>
            <p className="eyebrow">OUR STORY</p>
            <h2 id="story-title">Why Smart Care exists</h2>
            <p>
              Smart Care Polyclinic is a new-generation medical center in Dubai
              that combines clinical excellence with the power of Artificial
              Intelligence to transform the healthcare experience. We use
              intelligent technology to deliver faster, more accurate, and more
              connected care — raising the standard of quality and innovation in
              the UAE.
            </p>
            <p>
              We are driven by innovation, guided by compassion, and committed
              to ethical, transparent and high-impact medical care. We are proud
              to serve the UAE&rsquo;s vibrant community with a model of
              healthcare that&rsquo;s smarter, kinder and more effective.
            </p>
          </div>
          <div className="story__media">
            <Image
              src={aboutSideImage}
              alt="Inside Smart Care Polyclinic, Deira Dubai"
              fill
              sizes="(max-width: 1100px) 100vw, 460px"
              priority
            />
          </div>
        </div>
      </section>

      {/* Mission, vision, values */}
      <section
        className="about-section about-section--tint"
        aria-labelledby="mission-title"
      >
        <div className="sa-shell sa-shell--narrow">
          <div className="section-head">
            <p className="eyebrow">WHAT DRIVES US</p>
            <h2 id="mission-title">Our mission &amp; values</h2>
            <p>
              Guided by our commitment to excellence and compassionate care.
            </p>
          </div>

          <div className="split-pair">
            <div className="outline-card">
              <h3>Our mission</h3>
              <p>
                To deliver clinical excellence through a smart, multi-specialty
                polyclinic that blends AI-driven diagnostics, personalised care
                and evidence-based medicine — ensuring faster, more accurate and
                compassionate healthcare for the UAE community.
              </p>
            </div>
            <div className="outline-card">
              <h3>Our vision</h3>
              <p>
                To lead the future of healthcare in the UAE through a network of
                smart, patient-first clinics, uniting advanced technology such
                as AI with compassionate care to enhance health, longevity and
                quality of life.
              </p>
            </div>
          </div>

          <div className="section-head section-head--gap">
            <h2>The SMART values</h2>
          </div>

          <div className="value-grid">
            {VALUES.map((value) => (
              <div className="value" key={value.letter}>
                <span className="value__letter" aria-hidden="true">
                  {value.letter}
                </span>
                <span className="value__name">{value.name}</span>
                <span className="value__desc">{value.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="about-section" aria-labelledby="pillars-title">
        <div className="sa-shell sa-shell--narrow">
          <div className="section-head">
            <p className="eyebrow">WHAT WE&rsquo;RE KNOWN FOR</p>
            <h2 id="pillars-title">Care built on four things</h2>
          </div>

          <div className="pillar-grid">
            {PILLARS.map(({ Icon, name, desc }) => (
              <div className="pillar" key={name}>
                <Icon size={30} strokeWidth={1.75} aria-hidden="true" />
                <h3>{name}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing call to action */}
      <section className="closing" aria-labelledby="closing-title">
        <div className="closing__inner">
          <div className="closing__mark" aria-hidden="true" />
          <h2 id="closing-title">Experience the Smart Care difference</h2>
          <p>
            Book with a DHA-licensed doctor in Deira — or send us a message and
            we&rsquo;ll help you find the right department first.
          </p>
          <div className="closing__actions">
            <Link className="btn btn--primary" href="/appointments/book">
              Book an appointment
            </Link>
            <Link className="btn btn--outline" href="/contact">
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
