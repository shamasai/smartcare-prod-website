import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { SITE_URL, SITE_NAME, NAP, OG_IMAGE, getSiteUrl } from "@/lib/site";
import {
  ALL_PACKAGES,
  PACKAGE_SLUGS,
  getPackage,
  includesConsultation,
  packageEnquiryTopic,
  packageFaqs,
  packageHref,
  packageMetaDescription,
  packageSeoTitle,
  priceLabel,
  relatedPackages,
} from "@/lib/packages";
import { whatsappHref, TELEPHONE_DISPLAY, TELEPHONE_HREF } from "@/lib/whatsapp";
import { JsonLd } from "@/components/seo/JsonLd";
import { FaqSection } from "@/components/seo/FaqSection";
import { Amount } from "../../aesthetics/aed";

type Params = { id: string };

/** One static page per package; the catalogue is fixed at build time. */
export function generateStaticParams(): Params[] {
  return PACKAGE_SLUGS.map((slug) => ({ id: slug }));
}

/**
 * Unknown ids still render rather than 404.
 *
 * This route previously showed the full package list for *any* id, so links
 * with legacy numeric ids may exist in the wild. Those redirect to /packages
 * below instead of dying — a redirect to the list is what the page used to
 * show them anyway.
 */
export const dynamicParams = true;

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { id } = await params;
  const pkg = getPackage(id);

  if (!pkg) return { title: "Health Packages", robots: { index: false } };

  const title = packageSeoTitle(pkg);
  const description = packageMetaDescription(pkg);
  const canonical = packageHref(pkg.slug);

  return {
    title,
    description,
    keywords: pkg.keywords.join(", "),
    alternates: { canonical },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url: `${getSiteUrl()}${canonical}`,
      type: "article",
      locale: "en_AE",
      siteName: SITE_NAME,
      images: OG_IMAGE,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description,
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

export default async function PackagePage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { id } = await params;
  const pkg = getPackage(id);

  // A legacy or mistyped id goes to the list rather than a dead end.
  if (!pkg) redirect("/packages");

  const url = `${SITE_URL}${packageHref(pkg.slug)}`;
  const whatsapp = whatsappHref({
    topic: packageEnquiryTopic(pkg),
    path: packageHref(pkg.slug),
  });
  const faqs = packageFaqs(pkg);
  const related = relatedPackages(pkg);
  const consultation = includesConsultation(pkg);

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalTest",
        "@id": `${url}#test`,
        name: pkg.name,
        description: pkg.longDescription,
        url,
        // A tiered package is an AggregateOffer: quoting one price as *the*
        // price would be wrong for three of the four options.
        offers: pkg.options?.length
          ? {
              "@type": "AggregateOffer",
              priceCurrency: "AED",
              lowPrice: Math.min(...pkg.options.map((o) => o.priceAED)),
              highPrice: Math.max(...pkg.options.map((o) => o.priceAED)),
              offerCount: pkg.options.length,
              availability: "https://schema.org/InStock",
              url,
              seller: { "@id": `${SITE_URL}/#clinic` },
            }
          : {
              "@type": "Offer",
              priceCurrency: "AED",
              price: pkg.priceAED,
              availability: "https://schema.org/InStock",
              url,
              seller: { "@id": `${SITE_URL}/#clinic` },
            },
      },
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
            name: "Health Packages",
            item: `${SITE_URL}/packages`,
          },
          { "@type": "ListItem", position: 3, name: pkg.name, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={structuredData} id="package-schema" />

      <section className="treatment-head">
        <div className="sa-shell sa-shell--narrow">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/packages">Health Packages</Link>
            <span aria-hidden="true">/</span>
            <span className="crumbs__here">{pkg.name}</span>
          </nav>

          <div className="switcher" role="group" aria-label="Switch package">
            {ALL_PACKAGES.map((other) => (
              <Link
                key={other.slug}
                className="switcher__btn"
                href={packageHref(other.slug)}
                aria-current={other.slug === pkg.slug ? "page" : undefined}
              >
                {other.name}
              </Link>
            ))}
          </div>

          <div className="hero hero--treatment">
            <div className="hero__rule" aria-hidden="true" />
            <div className="hero__glow" aria-hidden="true" />
            <div className="hero__body">
              <p className="eyebrow eyebrow--on-dark">
                {pkg.category === "health" ? "HEALTH PACKAGE" : "LAB PANEL"} ·
                SMART CARE POLYCLINIC, DEIRA
              </p>
              <h1 className="hero__title">
                {pkg.name} <span className="hero__accent">in Dubai</span>
              </h1>
              <p className="hero__tagline">
                {pkg.description} Booked by message or phone so the clinic can
                hold a room and a nurse for you.
              </p>
              <div className="hero__actions">
                <a
                  className="btn btn--primary"
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-wa-source={`package-page-${pkg.slug}`}
                >
                  Book on WhatsApp
                </a>
                <a className="btn btn--ghost" href={TELEPHONE_HREF}>
                  Call {TELEPHONE_DISPLAY}
                </a>
              </div>
            </div>
          </div>

          <div className="stat-strip">
            <div className="stat stat--price">
              <div className="stat__label">
                {pkg.options?.length ? "PRICE FROM" : "PRICE"}
              </div>
              <div className="stat__price">
                <Amount value={pkg.priceAED} />
                {pkg.wasAED && (
                  <span className="stat__was" aria-label={`Was AED ${pkg.wasAED}`}>
                    {pkg.wasAED.toLocaleString("en-AE")}
                  </span>
                )}
              </div>
            </div>
            <div className="stat">
              <div className="stat__label">
                {pkg.parameterCount ? "COVERAGE" : "TESTS INCLUDED"}
              </div>
              <div className="stat__value">
                {pkg.parameterCount ?? `${pkg.includes.length} tests`}
              </div>
            </div>
            <div className="stat">
              <div className="stat__label">DOCTOR CONSULTATION</div>
              <div className="stat__value">
                {consultation ? "Included" : "Book separately"}
              </div>
            </div>
            <div className="stat">
              <div className="stat__label">WHERE</div>
              <div className="stat__value">
                {NAP.streetAddress}, {NAP.addressLocality}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="treatment-body">
        <div className="sa-shell sa-shell--narrow treatment-layout">
          <div className="treatment-main">
            <div>
              <h2>About the {pkg.name}</h2>
              <p className="prose">{pkg.longDescription}</p>
            </div>

            {/* Grouped where the clinic groups them — scans, tests,
                counselling — otherwise one flat list. */}
            {pkg.sections?.length ? (
              pkg.sections.map((section) => (
                <div key={section.title}>
                  <h2>{section.title}</h2>
                  <div className="benefit-grid">
                    {section.items.map((item) => (
                      <div className="benefit" key={item}>
                        <CheckIcon />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            ) : (
              <div>
                <h2>What&apos;s included</h2>
                <div className="benefit-grid">
                  {pkg.includes.map((item) => (
                    <div className="benefit" key={item}>
                      <CheckIcon />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {pkg.options?.length ? (
              <div id="pricing">
                <div className="pricing__head">
                  <h2>Pricing</h2>
                  <span className="pricing__currency">
                    All prices in UAE dirhams
                  </span>
                </div>
                <div className="price-table">
                  {pkg.options.map((option) => (
                    <div className="price-row" key={option.label}>
                      <span className="price-row__text">
                        <span className="price-row__label">{option.label}</span>
                      </span>
                      <span className="price-row__amounts">
                        <Amount
                          value={option.priceAED}
                          className="price-row__price"
                        />
                      </span>
                    </div>
                  ))}
                </div>
                <p className="pricing__note">
                  Which combination suits you is a conversation with the doctor
                  — message us and we will talk it through before anything is
                  booked.
                  {pkg.installments
                    ? " Tabby and Tamara instalments are available."
                    : ""}
                </p>
              </div>
            ) : null}

            <div className="split-pair">
              <div className="outline-card">
                <h3>Who it suits</h3>
                <p>{pkg.suitFor}</p>
              </div>
              <div className="outline-card">
                <h3>How booking works</h3>
                <p>
                  Packages are arranged by WhatsApp or phone rather than the
                  online form, so a room and a nurse are held for your slot.
                  Message us with the package name and we will confirm a time.
                </p>
              </div>
            </div>

            <div>
              <h2>Frequently asked questions</h2>
              <FaqSection faqs={faqs} idPrefix={`pkg-${pkg.slug}`} />
            </div>

            <div>
              <h2>Other packages</h2>
              <div className="related-grid">
                {related.map((other) => (
                  <Link
                    className="related"
                    key={other.slug}
                    href={packageHref(other.slug)}
                  >
                    <span className="related__name">{other.name}</span>
                    <span className="related__tagline">
                      {other.description}
                    </span>
                    <span className="related__more" aria-hidden="true">
                      AED {other.priceAED} &rarr;
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <aside className="treatment-rail" aria-label="Booking">
            <div className="book-card">
              <h2>Book the {pkg.name}</h2>
              <p>
                Send us the package name on WhatsApp and we will confirm a time
                — usually the same day.
              </p>
              <div className="book-card__price">
                <span className="book-card__from">PRICE</span>
                <Amount value={pkg.priceAED} className="book-card__amount" />
              </div>
              <a
                className="btn btn--primary btn--block"
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                data-wa-source={`package-rail-${pkg.slug}`}
              >
                Book on WhatsApp
              </a>
              <a className="btn btn--ghost btn--block" href={TELEPHONE_HREF}>
                Call the clinic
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
              <strong>Medical note.</strong> Test results are a starting point,
              not a diagnosis. Anything that needs explaining should be
              reviewed with a DHA-licensed doctor.
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
