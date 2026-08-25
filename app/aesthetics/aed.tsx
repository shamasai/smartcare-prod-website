import { formatAmount } from "@/lib/pricing";

/**
 * The UAE dirham symbol.
 *
 * Drawn as a CSS mask over `currentColor` (see `.sa .aed` in aesthetics.css),
 * exactly as the design does it, so the glyph inherits the surrounding text
 * colour and size and needs no font support. Decorative: the accessible name
 * comes from the "AED" text carried in `aria-label` on the amount.
 */
export function Aed() {
  return <span className="aed" aria-hidden="true" />;
}

/** A price with its symbol: ﷐1,200 — announced to screen readers as "AED 1,200". */
export function Amount({
  value,
  className,
}: {
  value: number;
  className?: string;
}) {
  return (
    <span className={className} aria-label={`AED ${formatAmount(value)}`}>
      <Aed />
      {formatAmount(value)}
    </span>
  );
}

/**
 * The card's offer pill. The offer text carries "AED " so the dirham glyph can
 * replace it inline; anything without it renders as plain text.
 */
export function OfferPill({ offer }: { offer: string }) {
  const marker = offer.indexOf("AED ");

  if (marker === -1) {
    return <span className="t-card__offer">{offer}</span>;
  }

  const before = offer.slice(0, marker);
  const after = offer.slice(marker + 4);

  return (
    <span className="t-card__offer" aria-label={offer}>
      <span className="t-card__offer-inner" aria-hidden="true">
        {before.trim()}
        <Aed />
        {after}
      </span>
    </span>
  );
}
