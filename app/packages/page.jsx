import { CalendarCheck, Lock, MessageSquare, ShieldCheck } from "lucide-react";
import { HealthPackages, PACKAGE_SECTIONS } from "@/components/health-packages";
import { JsonLd } from "@/components/seo/JsonLd";
import { ALL_PACKAGES, PACKAGE_PRICE_FROM } from "@/lib/packages";
import { SITE_URL, NAP } from "@/lib/site";
import { whatsappHref, TELEPHONE_DISPLAY, TELEPHONE_HREF } from "@/lib/whatsapp";

/**
 * Packages — health screening, pregnancy and lab panels.
 *
 * Rebuilt on the `.sa` design system so the list, the twelve-plus detail pages
 * and the rest of the site share one visual language. The page banner replaces
 * a flat image with the same gradient panel the treatment pages use.
 *
 * Every price on this page comes from lib/packages.ts — the cards, the Offer
 * schema below and the meta description in layout.tsx read the same records.
 */

const url = `${SITE_URL}/packages`;

const TRUST = [
  {
    Icon: ShieldCheck,
    title: "Trusted care",
    text: "DHA-licensed doctors and specialists.",
  },
  {
    Icon: CalendarCheck,
    title: "Easy booking",
    text: "Book by message or phone — we hold the slot for you.",
  },
  {
    Icon: MessageSquare,
    title: "Personal support",
    text: "Ask before you book; we will tell you which package fits.",
  },
  {
    Icon: Lock,
    title: "Confidential",
    text: "Your results and records stay between you and your doctor.",
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "OfferCatalog",
      "@id": `${url}#catalog`,
      name: "Health, pregnancy and lab packages",
      url,
      provider: { "@id": `${SITE_URL}/#clinic` },
      itemListElement: ALL_PACKAGES.map((pkg, index) => ({
        "@type": "Offer",
        position: index + 1,
        name: pkg.name,
        description: pkg.description,
        price: pkg.priceAED,
        priceCurrency: "AED",
        availability: "https://schema.org/InStock",
        url: `${url}/${pkg.slug}`,
        category:
          pkg.category === "health"
            ? "Health check"
            : pkg.category === "pregnancy"
              ? "Pregnancy care"
              : "Lab panel",
        itemOffered: {
          "@type": "MedicalTest",
          name: pkg.name,
          description: pkg.description,
        },
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Packages", item: url },
      ],
    },
  ],
};

export default function PackagesPage() {
  return (
    <>
      <JsonLd data={structuredData} id="packages-schema" />

      <section className="treatment-head" aria-labelledby="packages-title">
        <div className="sa-shell sa-shell--narrow">
          <div className="hero hero--treatment">
            <div className="hero__rule" aria-hidden="true" />
            <div className="hero__glow" aria-hidden="true" />
            <div className="hero__body">
              <p className="eyebrow eyebrow--on-dark eyebrow--wide">
                SMART CARE POLYCLINIC · DEIRA, DUBAI
              </p>
              <h1 className="hero__title" id="packages-title">
                Packages
              </h1>
              <p className="hero__lede">
                Simple, transparent healthcare packages — screening, pregnancy
                care and lab panels, each with its price and its full contents
                published up front. From AED {PACKAGE_PRICE_FROM}.
              </p>

              {/* Jump links rather than a JS filter: every package stays in
                  the HTML for crawlers and for anyone who lands mid-page. */}
              <div className="hero__actions">
                {PACKAGE_SECTIONS.map((section, index) => (
                  <a
                    key={section.id}
                    className={`btn btn--sm ${
                      index === 0 ? "btn--primary" : "btn--ghost"
                    }`}
                    href={`#${section.id}`}
                  >
                    {section.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <HealthPackages />

      <section aria-label="Why book with us">
        <div className="sa-shell sa-shell--narrow">
          <div className="pk-trust">
            {TRUST.map(({ Icon, title, text }) => (
              <div className="pk-trust__item" key={title}>
                <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
                <div>
                  <p className="pk-trust__title">{title}</p>
                  <p className="pk-trust__text">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="closing" aria-labelledby="packages-closing">
        <div className="closing__inner">
          <div className="closing__mark" aria-hidden="true" />
          <h2 id="packages-closing">Not sure which one you need?</h2>
          <p>
            Tell us what is going on and we will point you at the right package
            — or tell you that you do not need one. We are at{" "}
            {NAP.streetAddress}, {NAP.addressLocality}.
          </p>
          <div className="closing__actions">
            <a
              className="btn btn--primary"
              href={whatsappHref({
                topic: "your health packages",
                path: "/packages",
              })}
              target="_blank"
              rel="noopener noreferrer"
              data-wa-source="packages-closing"
            >
              Ask on WhatsApp
            </a>
            <a className="btn btn--outline" href={TELEPHONE_HREF}>
              Call {TELEPHONE_DISPLAY}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
