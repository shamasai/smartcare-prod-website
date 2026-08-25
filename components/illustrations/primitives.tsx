/**
 * Shared pieces for the treatment mechanism diagrams.
 *
 * All of these are original drawings. The alternative — a manufacturer's
 * before-and-after photographs — is licensed marketing material showing other
 * clinics' patients, and DHA rules restrict before-and-after imagery in
 * medical advertising in any case. A schematic of the mechanism carries no
 * licence, depicts no patient, and cannot be read as a promised outcome.
 *
 * Every diagram uses the same 640x340 viewBox and the same palette, so they
 * read as one set rather than nine unrelated pictures.
 */

export const SKIN_TOP = "#f6e3d8";
export const SKIN_MID = "#ecd0c2";
export const SKIN_DEEP = "#dcb8a6";
export const INK = "#0b1e45";
export const ACCENT = "#1d4ed8";
export const WARM = "#c2410c";
export const AQUA = "#38bdf8";
export const BLOOD = "#be123c";

/** Skin in cross-section: epidermis, dermis, subcutis. */
export function SkinLayers({
  labels = true,
  top = 96,
}: {
  labels?: boolean;
  top?: number;
}) {
  return (
    <>
      <rect x="0" y={top} width="640" height="42" fill={SKIN_TOP} />
      <rect x="0" y={top + 42} width="640" height="132" fill={SKIN_MID} />
      <rect x="0" y={top + 174} width="640" height="80" fill={SKIN_DEEP} />
      {labels && (
        <g
          fontSize="11"
          fontWeight="700"
          fill={INK}
          opacity="0.55"
          letterSpacing="0.08em"
        >
          <text x="14" y={top + 25}>EPIDERMIS</text>
          <text x="14" y={top + 67}>DERMIS</text>
          <text x="14" y={top + 199}>SUBCUTIS</text>
        </g>
      )}
    </>
  );
}

/** A fine needle entering from above, angled slightly for realism. */
export function Needle({
  x,
  toY,
  fromY = 20,
  width = 3,
}: {
  x: number;
  toY: number;
  fromY?: number;
  width?: number;
}) {
  return (
    <g>
      <line
        x1={x}
        y1={fromY}
        x2={x}
        y2={toY}
        stroke="#94a3b8"
        strokeWidth={width}
        strokeLinecap="round"
      />
      <circle cx={x} cy={fromY} r={width + 2} fill="#64748b" />
    </g>
  );
}

/** A callout label with a hairline pointing back at the thing it names. */
export function Callout({
  x,
  y,
  lines,
  toX,
  toY,
  colour = INK,
  anchor = "start",
}: {
  x: number;
  y: number;
  lines: string[];
  toX?: number;
  toY?: number;
  colour?: string;
  anchor?: "start" | "end" | "middle";
}) {
  return (
    <g>
      {toX !== undefined && toY !== undefined && (
        <line
          x1={anchor === "end" ? x + 6 : x - 6}
          y1={y - 4}
          x2={toX}
          y2={toY}
          stroke={INK}
          strokeWidth="1"
          opacity="0.35"
        />
      )}
      {lines.map((line, index) => (
        <text
          key={line}
          x={x}
          y={y + index * 17}
          textAnchor={anchor}
          fontSize="12.5"
          fontWeight={index === 0 ? 600 : 500}
          fill={colour}
          opacity={index === 0 ? 1 : 0.68}
        >
          {line}
        </text>
      ))}
    </g>
  );
}

/** A numbered step marker, for the diagrams that show a sequence. */
export function StepBadge({
  cx,
  cy,
  n,
  r = 15,
}: {
  cx: number;
  cy: number;
  n: number;
  r?: number;
}) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={ACCENT} />
      <text
        x={cx}
        y={cy + 4.5}
        textAnchor="middle"
        fontSize="13"
        fontWeight="800"
        fill="#ffffff"
      >
        {n}
      </text>
    </g>
  );
}
