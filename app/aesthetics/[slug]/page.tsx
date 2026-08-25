import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { machineForTreatment, machineHref } from "@/lib/machines";
import { SITE_URL, SITE_NAME, NAP, OG_IMAGE, getSiteUrl } from "@/lib/site";
import { getService } from "@/lib/services";
import { JsonLd } from "@/components/seo/JsonLd";
import { FaqSection } from "@/components/seo/FaqSection";
import { BeforeAfter } from "@/components/before-after";
import { TreatmentIllustration } from "@/components/treatment-illustration";
import { getTreatmentPhoto, TreatmentTeam } from "@/components/treatment-team";
import { getTreatmentBanner } from "@/lib/treatment-banner";
import {
  TREATMENT_LIST,
  TREATMENT_SLUGS,
  bookHref,
  getTreatment,
  goodFor,
  shortDowntime,
  treatmentHref,
  waHref,
} from "@/lib/aesthetics-data";
import { Amount } from "../aed";
import { getTreatmentPricing } from "@/lib/pricing";

type Params = { slug: string };

/** Every treatment is a static page — the catalogue is fixed at build time. */
export function generateStaticParams(): Params[] {
  return TREATMENT_SLUGS.map((slug) => ({ slug }));
}

/** An unknown slug is a 404, not a silent fallback to another treatment. */
export const dynamicParams = false;

/**
 * Every field comes from lib/services.ts — nothing about the page's search
 * appearance is written here, so the audit in /api/seo-audit proposes changes
 * against one file rather than twelve page components.
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) return {};

  const canonical = service.path;

  return {
    title: service.seoTitle,
    description: service.metaDescription,
    keywords: service.keywords.join(", "),
    alternates: { canonical },
    openGraph: {
      type: "article",
      url: `${getSiteUrl()}${canonical}`,
      title: `${service.seoTitle} | ${SITE_NAME}`,
      description: service.metaDescription,
      locale: "en_AE",
      siteName: SITE_NAME,
      images: OG_IMAGE,
    },
    twitter: {
      card: "summary_large_image",
      title: `${service.seoTitle} | ${SITE_NAME}`,
      description: service.metaDescription,
    },
  };
}

const CheckIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#1d4ed8"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

export default async function TreatmentPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const treatment = getTreatment(slug);

  if (!treatment) notFound();

  const url = `${SITE_URL}${treatmentHref(treatment.slug)}`;
  const booking = bookHref(treatment.name);
  const whatsapp = waHref(treatment.name, treatment.slug);

  const related = treatment.related
    .map(getTreatment)
    .filter((t) => t !== undefined);

  // Every price on this page — stat, table and rail — comes from this one
  // lookup in lib/pricing.ts, so they cannot disagree with each other.
  const pricing = getTreatmentPricing(treatment.slug);

  // undefined for anything we don't own a device for — injectables, IV.
  const machine = machineForTreatment(treatment.slug);

  const faqs = treatment.faqs.map((faq) => ({ question: faq.q, answer: faq.a }));

  // Sits inside the hero rather than in a band of its own — the crop's empty
  // left third is exactly where the copy goes.
  const photo = getTreatmentPhoto(treatment.slug);
  const banner = getTreatmentBanner(treatment.slug);

  // The SEO record for this treatment. Present for every catalogue entry; the
  // guard keeps the page rendering if one is ever added without SEO fields.
  const service = getService(treatment.slug);

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalProcedure",
        "@id": `${url}#procedure`,
        name: treatment.name,
        description: service?.longDescription ?? treatment.what,
        howPerformed: treatment.how,
        url,
        procedureType: "https://schema.org/NoninvasiveProcedure",
        // Offer is omitted entirely when we publish no price — an Offer
        // without a price is invalid, and a price of 0 would be a lie.
        ...(service?.priceAED !== null && service?.priceAED !== undefined
          ? {
              offers: {
                "@type": "Offer",
                priceCurrency: "AED",
                price: service.priceAED,
                availability: "https://schema.org/InStock",
                url,
              },
            }
          : {}),
        bodyLocation: treatment.areas,
        followup: treatment.aftercare.join(" "),
        provider: { "@id": `${SITE_URL}/#clinic` },
      },
      // Built from the same array FaqSection renders below, so the markup and
      // the schema cannot describe different questions.
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Smart Aesthetics",
            item: `${SITE_URL}/aesthetics`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: treatment.name,
            item: url,
          },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={structuredData} id="treatment-schema" />

      {/* Breadcrumb, switcher, hero, stat strip */}
      <section className="treatment-head">
        <div className="sa-shell sa-shell--narrow">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/aesthetics">Smart Aesthetics</Link>
            <span aria-hidden="true">/</span>
            <span className="crumbs__here">{treatment.name}</span>
          </nav>

          <div className="switcher" role="group" aria-label="Switch treatment">
            {TREATMENT_LIST.map((other) => (
              <Link
                key={other.slug}
                className="switcher__btn"
                href={treatmentHref(other.slug)}
                aria-current={
                  other.slug === treatment.slug ? "page" : undefined
                }
              >
                {other.name}
              </Link>
            ))}
          </div>

          <div
            className={`hero hero--treatment${
              photo
                ? photo.cutout
                  ? " hero--with-cutout"
                  : " hero--with-photo"
                : ""
            }`}
          >
            <div className="hero__rule" aria-hidden="true" />
            <div className="hero__glow" aria-hidden="true" />
            <div className="hero__body">
              <p className="eyebrow eyebrow--on-dark">
                {treatment.category.toUpperCase()} · SMART AESTHETICS, DUBAI
              </p>
              <h1 className="hero__title">
                {treatment.name} <span className="hero__accent">in Dubai</span>
              </h1>
              {banner ? (
                <p className="hero__strap">{banner.strapline}</p>
              ) : (
                <p className="hero__hook">&ldquo;{treatment.hook}&rdquo;</p>
              )}
              {/* The device is named up here as well as in the callout below:
                  for these three treatments the machine is the first thing
                  people compare between clinics. */}
              <p className="hero__tagline">
                {treatment.tagline} —{" "}
                {machine ? `performed on the ${machine.device} ` : "assessed and delivered "}
                under DHA-licensed medical supervision at Smart Care
                Polyclinic, Deira.
              </p>
              <div className="hero__actions">
                <Link className="btn btn--primary" href={booking}>
                  Book this treatment
                </Link>
                <a
                  className="btn btn--ghost"
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ask on WhatsApp
                </a>
              </div>

              {banner && (
                <ul className="hero__features">
                  {banner.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              )}
            </div>

            {photo && (
              <div
                className={`hero__media${
                  photo.cutout ? " hero__media--cutout" : ""
                }`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 900px) 100vw, 440px"
                  priority
                  className="hero__media-img"
                />
              </div>
            )}
          </div>

          <div className="stat-strip">
            <div className="stat">
              <div className="stat__label">TREATMENT TIME</div>
              <div className="stat__value">{treatment.time}</div>
            </div>
            <div className="stat">
              <div className="stat__label">DOWNTIME</div>
              <div className="stat__value">{shortDowntime(treatment)}</div>
            </div>
            <div className="stat">
              <div className="stat__label">GOOD FOR</div>
              <div className="stat__value">{goodFor(treatment)}</div>
            </div>
            {pricing && (
              <div className="stat stat--price">
                <div className="stat__label">PRICE FROM</div>
                <div className="stat__price">
                  <Amount value={pricing.from} />
                  <span className="stat__unit">{pricing.unit}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="treatment-body">
        <div className="sa-shell sa-shell--narrow treatment-layout">
          <div className="treatment-main">
            <div>
              <h2>What is {treatment.name}?</h2>
              <p className="prose">{treatment.what}</p>
            </div>

            <div>
              <h2>How it works</h2>
              <p className="prose">{treatment.how}</p>
            </div>

            {/* The device this treatment runs on, when we own one. Named here
                because the machine is most of what separates one clinic's
                version of these treatments from another's. */}
            {machine && (
              <div>
                <h2>The machine we use</h2>
                <div className="device-callout">
                  <div className="device-callout__media">
                    <Image
                      src={machine.photo}
                      alt={machine.photoAlt}
                      sizes="(max-width: 900px) 100vw, 280px"
                    />
                  </div>
                  <div className="device-callout__body">
                    <p className="device-callout__label">PERFORMED ON</p>
                    <h3>{machine.device}</h3>
                    <p className="device-callout__note">{machine.shortNote}</p>
                    <ul className="device-callout__points">
                      {machine.whyItMatters.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                    <Link
                      className="btn btn--sm"
                      href={machineHref(machine.id)}
                    >
                      See the machine
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {/* Renders only when a treatment declares beforeAfter — see the
                note on that field in lib/aesthetics-data.ts. */}
            <TreatmentIllustration slug={treatment.slug} />

            <BeforeAfter data={treatment.beforeAfter} />

            <TreatmentTeam slug={treatment.slug} />

            <div>
              <h2>Benefits</h2>
              <div className="benefit-grid">
                {treatment.benefits.map((benefit) => (
                  <div className="benefit" key={benefit}>
                    <CheckIcon />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2>Treatment areas</h2>
              <ul className="area-list">
                {treatment.areas.map((area) => (
                  <li className="area" key={area}>
                    {area}
                  </li>
                ))}
              </ul>
            </div>

            {pricing && (
              <div id="pricing">
                <div className="pricing__head">
                  <h2>Pricing</h2>
                  <span className="pricing__currency">
                    All prices in UAE dirhams
                  </span>
                </div>
                <div className="price-table">
                  {pricing.items.map((item, index) => (
                    <div
                      className={`price-row${item.best ? " price-row--best" : ""}`}
                      key={`${item.label}-${index}`}
                    >
                      <span className="price-row__text">
                        <span className="price-row__label">
                          {item.label}
                          {item.best && (
                            <span className="price-row__badge">BEST VALUE</span>
                          )}
                        </span>
                        {item.detail && (
                          <span className="price-row__detail">
                            {item.detail}
                          </span>
                        )}
                      </span>
                      <span className="price-row__amounts">
                        <Amount
                          value={item.price}
                          className="price-row__price"
                        />
                        {item.was !== undefined && (
                          <span
                            className="price-row__was"
                            aria-label={`Was AED ${item.was}`}
                          >
                            {item.was.toLocaleString("en-AE")}
                          </span>
                        )}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="pricing__note">
                  {pricing.consultNote ? `${pricing.consultNote} ` : ""}
                  Prices are fixed and confirmed at your visit; the doctor
                  recommends only what suits you.
                </p>
              </div>
            )}

            <div className="split-pair">
              <div className="outline-card">
                <h3>Expected results</h3>
                <p>{treatment.results}</p>
              </div>
              <div className="outline-card">
                <h3>Who it may suit</h3>
                <p>{treatment.suitFor}</p>
              </div>
            </div>

            <div>
              <h2>Side effects &amp; aftercare</h2>
              <p className="section-note">
                Individual responses vary — the team explains everything before
                treatment and is one message away after it.
              </p>
              <ul className="aftercare-list">
                {treatment.aftercare.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div>
              <h2>Frequently asked questions</h2>
              <FaqSection faqs={faqs} />
            </div>

            <div>
              <h2>Related treatments</h2>
              <div className="related-grid">
                {related.map((other) => (
                  <Link
                    className="related"
                    key={other.slug}
                    href={treatmentHref(other.slug)}
                  >
                    <span className="related__name">{other.name}</span>
                    <span className="related__tagline">{other.tagline}</span>
                    <span className="related__more" aria-hidden="true">
                      Learn more &rarr;
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <aside className="treatment-rail" aria-label="Booking">
            <div className="book-card">
              <h2>Book {treatment.name}</h2>
              <p>
                Starts with a doctor consultation — {treatment.name} is filled
                in on the booking form for you.
              </p>
              {pricing && (
                <div className="book-card__price">
                  <span className="book-card__from">FROM</span>
                  <Amount value={pricing.from} className="book-card__amount" />
                  <span className="book-card__unit">{pricing.unit}</span>
                </div>
              )}
              <Link className="btn btn--primary btn--block" href={booking}>
                Book appointment
              </Link>
              <a
                className="btn btn--ghost btn--block"
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp us
              </a>
              <address className="book-card__contact">
                Smart Care Polyclinic
                <br />
                {NAP.streetAddress}, {NAP.addressLocality}, {NAP.addressRegion}
                <br />
                <a href={`tel:${NAP.telephoneE164}`}>{NAP.telephone}</a>
              </address>
            </div>

            <p className="medical-note">
              <strong>Medical note.</strong> Results and experiences vary by
              individual. All treatments are subject to a consultation and
              suitability assessment by a DHA-licensed doctor.
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
