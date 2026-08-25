import Image from "next/image";
import Link from "next/link";
import { SITE_URL, NAP } from "@/lib/site";
import {
  bookHref,
  getTreatment,
  goodFor,
  shortDowntime,
  treatmentHref,
  waHref,
} from "@/lib/aesthetics-data";
import { getTreatmentPricing } from "@/lib/pricing";
import { Amount } from "../aesthetics/aed";
import { MACHINE_LIST, machineHref, type Machine } from "@/lib/machines";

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

/**
 * One device page.
 *
 * The three routes under /AIMachines differ only by which record they pass in,
 * so the markup lives here once. Session length, downtime and price are read
 * from the matching treatment rather than restated, so a change in
 * lib/aesthetics-data.ts or lib/pricing.ts reaches these pages too.
 */
export function MachinePage({ machine }: { machine: Machine }) {
  const url = `${SITE_URL}${machineHref(machine.id)}`;
  const treatment = getTreatment(machine.treatmentSlug);
  const pricing = getTreatmentPricing(machine.treatmentSlug);
  const booking = bookHref(machine.bookingName);
  const whatsapp = waHref(machine.bookingName, machine.treatmentSlug);
  const others = MACHINE_LIST.filter((other) => other.id !== machine.id);
  const fullName = `${machine.name} ${machine.accent}`;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalDevice",
        "@id": `${url}#device`,
        name: machine.device,
        description: machine.what,
        url,
        provider: { "@id": `${SITE_URL}/#clinic` },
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
          { "@type": "ListItem", position: 3, name: fullName, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* Breadcrumb, device switcher, hero, stat strip */}
      <section className="treatment-head">
        <div className="sa-shell sa-shell--narrow">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/aesthetics">Smart Aesthetics</Link>
            <span aria-hidden="true">/</span>
            <span className="crumbs__here">{fullName}</span>
          </nav>

          <div className="switcher" role="group" aria-label="Switch device">
            {MACHINE_LIST.map((other) => (
              <Link
                key={other.id}
                className="switcher__btn"
                href={machineHref(other.id)}
                aria-current={other.id === machine.id ? "page" : undefined}
              >
                {other.name} {other.accent}
              </Link>
            ))}
          </div>

          <div className="hero hero--treatment">
            <div className="hero__rule" aria-hidden="true" />
            <div className="hero__glow" aria-hidden="true" />
            <div className="hero__body">
              <p className="eyebrow eyebrow--on-dark">{machine.eyebrow}</p>
              <h1 className="hero__title">
                {machine.name} <span className="hero__accent">{machine.accent}</span>
              </h1>
              <p className="hero__hook">&ldquo;{machine.hook}&rdquo;</p>
              <p className="hero__tagline">
                {machine.tagline} — operated under DHA-licensed medical
                supervision at Smart Care Polyclinic, Deira.
              </p>
              <div className="hero__actions">
                <Link className="btn btn--primary" href={booking}>
                  Book a consultation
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
            </div>
          </div>

          {/* Facts come from the treatment this device delivers, so the two
              pages can never quote different session times or prices. */}
          {treatment && (
            <div className="stat-strip">
              <div className="stat">
                <div className="stat__label">SESSION TIME</div>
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
          )}
        </div>
      </section>

      {/* Body */}
      <section className="treatment-body">
        <div className="sa-shell sa-shell--narrow treatment-layout">
          <div className="treatment-main">
            <div className="machine-shot">
              <Image
                src={machine.photo}
                alt={machine.photoAlt}
                priority
                sizes="(max-width: 1100px) 100vw, 760px"
              />
              {/* "Candela · Candela GentleMax Pro" would be silly, so the
                  maker is dropped when the device name already carries it. */}
              <p className="machine-shot__caption">
                {machine.device.startsWith(machine.maker)
                  ? machine.device
                  : `${machine.maker} · ${machine.device}`}
              </p>
            </div>

            <div>
              <h2>What it is</h2>
              <p className="prose">{machine.what}</p>
            </div>

            <div>
              <h2>How it works</h2>
              <p className="prose">{machine.how}</p>
            </div>

            <div>
              <h2>How a session runs</h2>
              <div className="flow">
                {machine.steps.map((step) => (
                  <div className="flow__step" key={step.title}>
                    <p className="flow__title">{step.title}</p>
                    <p className="flow__detail">{step.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2>Key benefits</h2>
              <div className="benefit-grid">
                {machine.benefits.map((benefit) => (
                  <div className="benefit" key={benefit}>
                    <CheckIcon />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2>The hardware</h2>
              <ul className="spec-list">
                {machine.specs.map((spec) => (
                  <li className="spec" key={spec.label}>
                    <span className="spec__label">{spec.label}</span>
                    <span className="spec__value">{spec.value}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="split-pair">
              <div className="outline-card">
                <h3>Who it suits</h3>
                <p>{machine.suits}</p>
              </div>
              <div className="outline-card">
                <h3>What to expect</h3>
                <p>{machine.expect}</p>
              </div>
            </div>

            {treatment && (
              <div>
                <h2>The treatment in full</h2>
                <p className="section-note">
                  Pricing, aftercare, suitability and the questions people
                  actually ask are all on the treatment page.
                </p>
                <div className="device-grid">
                  <Link
                    className="device"
                    href={treatmentHref(treatment.slug)}
                  >
                    <span className="device__name">{treatment.name}</span>
                    <span className="device__tagline">
                      {treatment.tagline}
                    </span>
                    <span className="device__more" aria-hidden="true">
                      Read the full page &rarr;
                    </span>
                  </Link>
                </div>
              </div>
            )}

            <div>
              <h2>Our other technology</h2>
              <div className="device-grid">
                {others.map((other) => (
                  <Link
                    className="device"
                    key={other.id}
                    href={machineHref(other.id)}
                  >
                    <span className="device__name">
                      {other.name} {other.accent}
                    </span>
                    <span className="device__tagline">{other.tagline}</span>
                    <span className="device__more" aria-hidden="true">
                      Learn more &rarr;
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <aside className="treatment-rail" aria-label="Booking">
            <div className="book-card">
              <h2>Book {machine.bookingName}</h2>
              <p>
                Starts with a doctor consultation — {machine.bookingName} is
                filled in on the booking form for you.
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
