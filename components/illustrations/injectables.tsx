import { ACCENT, AQUA, Callout, INK, Needle, WARM } from "./primitives";

/** The split panel uses one flat tissue tone rather than the layered stack. */
const TISSUE = "#f0d6c8";

/**
 * Botox — the signal from nerve to muscle is interrupted.
 *
 * Drawn at the neuromuscular junction rather than on a face, because that is
 * where the mechanism actually is, and a face with lines drawn on and off
 * would edge towards a before-and-after.
 */
export function BotoxDiagram() {
  return (
    <svg
      viewBox="0 0 640 340"
      role="img"
      aria-label="Diagram of a nerve ending meeting a muscle fibre. Botulinum toxin blocks the release of acetylcholine into the gap, so the signal does not reach the muscle and it does not contract."
      className="tx-svg"
    >
      <rect x="0" y="0" width="640" height="340" fill="#f8fafc" />

      {/* Nerve, arriving from the left */}
      <path
        d="M0 96 L150 96 C196 96 214 116 214 140 L214 160"
        stroke="#fbbf24"
        strokeWidth="18"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M0 96 L150 96 C196 96 214 116 214 140 L214 160"
        stroke="#f59e0b"
        strokeWidth="3"
        fill="none"
        strokeDasharray="10 12"
        strokeLinecap="round"
      />

      {/* Terminal bulb */}
      <ellipse cx="214" cy="182" rx="52" ry="34" fill="#fde68a" />
      <ellipse cx="214" cy="182" rx="52" ry="34" fill="none" stroke="#b45309" strokeWidth="1.6" />

      {/* Vesicles of acetylcholine, held back */}
      <g fill={ACCENT} opacity="0.75">
        <circle cx="196" cy="176" r="8" />
        <circle cx="222" cy="168" r="7" />
        <circle cx="232" cy="192" r="6" />
        <circle cx="200" cy="198" r="5.5" />
      </g>

      {/* The blocked release */}
      <g>
        <line x1="214" y1="216" x2="214" y2="240" stroke={ACCENT} strokeWidth="3" opacity="0.35" />
        <circle cx="214" cy="238" r="19" fill="#fee2e2" stroke={WARM} strokeWidth="3" />
        <line
          x1="202"
          y1="226"
          x2="226"
          y2="250"
          stroke={WARM}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </g>

      {/* Muscle fibre, at rest */}
      <g>
        <rect x="60" y="268" width="500" height="46" rx="23" fill="#fecaca" />
        <rect
          x="60"
          y="268"
          width="500"
          height="46"
          rx="23"
          fill="none"
          stroke="#e11d48"
          strokeWidth="1.6"
          opacity="0.6"
        />
        <g stroke="#e11d48" strokeWidth="1.4" opacity="0.4">
          {[110, 160, 210, 260, 310, 360, 410, 460, 510].map((x) => (
            <line key={x} x1={x} y1="272" x2={x} y2="310" />
          ))}
        </g>
      </g>

      <Callout x={20} y={70} lines={["Nerve signal arrives"]} toX={100} toY={90} />
      <Callout
        x={288}
        y={166}
        lines={["Acetylcholine stays", "in the nerve ending"]}
        toX={262}
        toY={180}
        colour={ACCENT}
      />
      <Callout
        x={288}
        y={238}
        lines={["Release is blocked"]}
        toX={236}
        toY={238}
        colour={WARM}
      />
      <Callout
        x={320}
        y={332}
        lines={["The muscle does not contract, so the lines it creates soften"]}
        anchor="middle"
      />
    </svg>
  );
}

/**
 * Dermal filler — gel placed at a set depth, supporting the tissue above.
 *
 * A split panel: untreated on the left, filler in place on the right. Same
 * schematic skin on both sides, so it reads as mechanism rather than result.
 */
export function FillersDiagram() {
  return (
    <svg
      viewBox="0 0 640 340"
      role="img"
      aria-label="Split cross-section. On the left, tissue with volume loss dips inward. On the right, hyaluronic acid gel placed at a set depth supports the tissue above it."
      className="tx-svg"
    >
      <rect x="0" y="0" width="640" height="340" fill="#f8fafc" />

      {/* LEFT — volume loss */}
      <path
        d="M0 120 C60 118 96 152 160 156 C224 160 268 128 310 126 L310 300 L0 300 Z"
        fill={TISSUE}
      />
      <path
        d="M0 120 C60 118 96 152 160 156 C224 160 268 128 310 126"
        stroke="#c2836a"
        strokeWidth="2"
        fill="none"
      />

      {/* RIGHT — supported */}
      <path
        d="M330 124 C384 116 430 110 490 110 C550 110 596 114 640 118 L640 300 L330 300 Z"
        fill={TISSUE}
      />
      <path
        d="M330 124 C384 116 430 110 490 110 C550 110 596 114 640 118"
        stroke="#c2836a"
        strokeWidth="2"
        fill="none"
      />

      {/* The gel, sitting deep */}
      <ellipse cx="486" cy="196" rx="96" ry="34" fill={ACCENT} opacity="0.2" />
      <ellipse cx="486" cy="196" rx="70" ry="24" fill={ACCENT} opacity="0.32" />
      <g stroke={ACCENT} strokeWidth="1.6" opacity="0.55" fill="none">
        <path d="M440 160 L440 142" />
        <path d="M434 150 L440 138 L446 150" />
        <path d="M486 154 L486 132" />
        <path d="M480 142 L486 130 L492 142" />
        <path d="M532 160 L532 142" />
        <path d="M526 150 L532 138 L538 150" />
      </g>

      {/* Water attracted to the gel */}
      <g fill={AQUA} opacity="0.8">
        <circle cx="430" cy="222" r="4" />
        <circle cx="486" cy="230" r="3.4" />
        <circle cx="540" cy="220" r="3.8" />
      </g>

      {/* Cannula */}
      <Needle x={600} toY={196} fromY={44} width={3.4} />

      {/* Divider */}
      <line x1="320" y1="60" x2="320" y2="316" stroke={INK} strokeWidth="1" strokeDasharray="6 7" opacity="0.3" />

      <g fontSize="12" fontWeight="700" fill={INK} letterSpacing="0.1em" opacity="0.6">
        <text x="20" y="48">WITHOUT SUPPORT</text>
        <text x="340" y="48">GEL PLACED AT DEPTH</text>
      </g>

      <Callout
        x={20}
        y={200}
        lines={["Tissue dips where", "volume is lost"]}
        toX={150}
        toY={158}
      />
      <Callout
        x={340}
        y={264}
        lines={["The gel supports the tissue above it,", "and attracts water as it settles"]}
        colour={ACCENT}
      />
    </svg>
  );
}
