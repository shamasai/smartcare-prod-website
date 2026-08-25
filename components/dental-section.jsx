import Link from "next/link";
import Image from "next/image";
import { DENTAL_CONSULTATION_IS_FREE, DENTAL_SERVICES } from "@/lib/dental";
import { whatsappHref, TELEPHONE_DISPLAY, TELEPHONE_HREF } from "@/lib/whatsapp";
import { Amount } from "@/app/aesthetics/aed";

/**
 * Dentistry on the packages page.
 *
 * Dental work is priced per unit rather than sold as bundles, so this is a
 * price list rather than a card grid — the unit is named beside every figure
 * ("per tooth", "per arch") so nobody reads a per-tooth price as the cost of
 * the whole job.
 */
export function DentalSection() {
  return (
    <section className="pk-section" id="dental" aria-labelledby="dental-title">
      <div className="sa-shell sa-shell--narrow">
        <div className="pk-section__head">
          <h2 id="dental-title">Dental Prices</h2>
          <div className="pk-rule" aria-hidden="true">
            <span />
          </div>
          <p>
            Priced per tooth, per arch or per session — never as a vague
            estimate. The examination is free, so you have the figure in front
            of you before anything is agreed.
          </p>
        </div>

        {DENTAL_CONSULTATION_IS_FREE && (
          <div className="dental-banner">
            <div className="dental-banner__media">
              <Image
                src="/Banners/hero/dental.jpg"
                alt="The dental surgery at Smart Care Polyclinic, Deira"
                width={1360}
                height={543}
                sizes="(max-width: 900px) 100vw, 420px"
                className="dental-banner__img"
              />
            </div>
            <div className="dental-banner__body">
              <p className="dental-banner__label">THE CONSULTATION IS FREE</p>
              <h3>See the dentist before you spend anything</h3>
              <p className="dental-banner__text">
                The examination and the treatment plan cost nothing. A fee
                applies only once you and the dentist agree on what needs
                doing — and you will have the number first.
              </p>
              <div className="dental-banner__actions">
                <a
                  className="btn btn--primary btn--sm"
                  href={whatsappHref({
                    topic: "a dental appointment",
                    path: "/packages",
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-wa-source="dental-banner"
                >
                  Book a free check-up &rarr;
                </a>
                <Link className="btn btn--outline btn--sm" href="/departments/Dentistry">
                  Dentistry department
                </Link>
              </div>
            </div>
          </div>
        )}

        <ul className="dental-list">
          {DENTAL_SERVICES.map((service) => (
            <li className="dental-row" key={service.slug}>
              <div className="dental-row__main">
                <p className="dental-row__name">{service.name}</p>
                <p className="dental-row__desc">{service.description}</p>
                <p className="dental-row__detail">{service.detail}</p>
              </div>
              <div className="dental-row__price">
                {service.isFrom && (
                  <span className="dental-row__from">FROM</span>
                )}
                <Amount
                  value={service.priceAED}
                  className="dental-row__amount"
                />
                <span className="dental-row__unit">{service.unit}</span>
                <a
                  className="btn btn--primary btn--sm dental-row__cta"
                  href={whatsappHref({
                    topic: `${service.name} (AED ${service.priceAED.toLocaleString("en-AE")} ${service.unit})`,
                    path: "/packages",
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-wa-source={`dental-${service.slug}`}
                >
                  Book
                </a>
              </div>
            </li>
          ))}
        </ul>

        <p className="dental-footnote">
          Prices are per the unit shown and are confirmed at your free
          examination. Ask us for a written estimate before treatment starts —
          or call <a href={TELEPHONE_HREF}>{TELEPHONE_DISPLAY}</a>.
        </p>
      </div>
    </section>
  );
}
