import Link from "next/link";
import {
  Baby,
  Check,
  ClipboardList,
  FlaskConical,
  Stethoscope,
} from "lucide-react";
import {
  HEALTH_PACKAGES,
  LAB_PACKAGES,
  PREGNANCY_PACKAGES,
  packageEnquiryTopic,
  packageHighlights,
  packageHref,
  packageRest,
  packageSaving,
  packageScope,
} from "@/lib/packages";
import { DentalSection } from "@/components/dental-section";
import {
  whatsappHref,
  TELEPHONE_DISPLAY,
  TELEPHONE_HREF,
} from "@/lib/whatsapp";
import { Amount } from "@/app/aesthetics/aed";

const CATEGORY_ICON = {
  health: Stethoscope,
  pregnancy: Baby,
  lab: FlaskConical,
};

/**
 * One package card.
 *
 * Deliberately not a list of everything in the bundle. The old cards printed
 * every inclusion, which made twelve of them unreadable side by side — three
 * highlights carry the card, the rest is one muted line, and the full list is
 * one click away on the package's own page.
 */
function PackageCard({ pkg }) {
  const Icon = CATEGORY_ICON[pkg.category] ?? ClipboardList;
  const saving = packageSaving(pkg);
  const highlights = packageHighlights(pkg);
  const rest = packageRest(pkg);
  const tiered = Boolean(pkg.options?.length);

  return (
    <article className="pk-card">
      <div className="pk-card__top">
        <span className="pk-icon" aria-hidden="true">
          <Icon size={24} strokeWidth={1.7} />
        </span>
        {/* Shown only where a previous price is actually advertised — never
            inferred from a "SAVE 30%" badge on a creative. */}
        {saving !== null && (
          <span className="pk-save">
            <span className="pk-save__label">SAVE</span>
            <span className="pk-save__amount">
              AED {saving.toLocaleString("en-AE")}
            </span>
          </span>
        )}
      </div>

      <h3 className="pk-card__name">
        <Link href={packageHref(pkg.slug)}>{pkg.name}</Link>
      </h3>
      <p className="pk-card__scope">{packageScope(pkg)}</p>

      <p className="pk-price">
        {tiered && <span className="pk-price__from">FROM</span>}
        <Amount value={pkg.priceAED} className="pk-price__amount" />
        {pkg.wasAED && (
          <span
            className="pk-price__was"
            aria-label={`Was AED ${pkg.wasAED.toLocaleString("en-AE")}`}
          >
            AED {pkg.wasAED.toLocaleString("en-AE")}
          </span>
        )}
        {tiered && (
          <span className="pk-price__unit">
            {pkg.options.length} scan options
          </span>
        )}
      </p>

      <ul className="pk-list">
        {highlights.map((item) => (
          <li key={item}>
            <Check size={17} strokeWidth={2.6} aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      {rest.length > 0 && (
        <p className="pk-more">
          {rest.slice(0, 5).join(" · ")}
          {rest.length > 5 ? " + more" : ""}
        </p>
      )}

      <p className="pk-inclusions">
        <Link href={packageHref(pkg.slug)}>
          View all {pkg.includes.length} inclusions &rarr;
        </Link>
      </p>

      <div className="pk-spacer" />

      <div className="pk-actions">
        <a
          className="btn btn--primary btn--block btn--sm"
          href={whatsappHref({
            topic: packageEnquiryTopic(pkg),
            path: "/packages",
          })}
          target="_blank"
          rel="noopener noreferrer"
          data-wa-source={`package-${pkg.slug}`}
          aria-label={`Book the ${pkg.name} on WhatsApp`}
        >
          Book package &rarr;
        </a>
        <p className="pk-call">
          or call <a href={TELEPHONE_HREF}>{TELEPHONE_DISPLAY}</a>
        </p>
      </div>
    </article>
  );
}

function PackageSection({ id, title, intro, packages }) {
  if (packages.length === 0) return null;

  return (
    <section className="pk-section" id={id} aria-labelledby={`${id}-title`}>
      <div className="sa-shell sa-shell--narrow">
        <div className="pk-section__head">
          <h2 id={`${id}-title`}>{title}</h2>
          <div className="pk-rule" aria-hidden="true">
            <span />
          </div>
          <p>{intro}</p>
        </div>

        <div className="pk-grid">
          {packages.map((pkg) => (
            <PackageCard pkg={pkg} key={pkg.slug} />
          ))}
        </div>
      </div>
    </section>
  );
}

/** The anchors the hero's category chips jump to. */
export const PACKAGE_SECTIONS = [
  { id: "health", label: "Health Screening" },
  { id: "pregnancy", label: "Pregnancy" },
  { id: "lab", label: "Lab Panels" },
  { id: "dental", label: "Dental" },
];

/**
 * The three package families.
 *
 * Rendered from lib/packages.ts, so these cards, the Offer schema on
 * /packages and the WhatsApp messages all quote the same numbers.
 */
export function HealthPackages() {
  return (
    <>
      <PackageSection
        id="health"
        title="Health Packages"
        intro="General screening bundles, from a baseline check to the fullest picture we offer in a single visit."
        packages={HEALTH_PACKAGES}
      />

      <PackageSection
        id="pregnancy"
        title="Pregnancy Packages"
        intro="Trimester-by-trimester antenatal care with our Obstetrics and Gynaecology team, arranged as one package per stage."
        packages={PREGNANCY_PACKAGES}
      />

      <PackageSection
        id="lab"
        title="Lab Panels"
        intro="Targeted blood panels for a specific question — tiredness, hair loss, blood sugar, heart risk — rather than a general screen."
        packages={LAB_PACKAGES}
      />

      <DentalSection />
    </>
  );
}
