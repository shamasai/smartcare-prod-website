import {
  ACCENT,
  AQUA,
  BLOOD,
  Callout,
  INK,
  Needle,
  SkinLayers,
  StepBadge,
  WARM,
} from "./primitives";

/** A hair follicle in cross-section, reused by both scalp diagrams. */
function Follicle({ x, top = 96 }: { x: number; top?: number }) {
  return (
    <g>
      <path
        d={`M${x} ${top} L${x - 2} ${top - 44}`}
        stroke={INK}
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d={`M${x} ${top} C${x + 1} ${top + 56} ${x - 5} ${top + 92} ${x - 2} ${top + 118}`}
        stroke={INK}
        strokeWidth="4.5"
        fill="none"
        strokeLinecap="round"
      />
      <ellipse cx={x - 2} cy={top + 132} rx="14" ry="17" fill={INK} opacity="0.85" />
      {/* Blood supply at the base */}
      <path
        d={`M${x - 24} ${top + 148} C${x - 10} ${top + 142} ${x + 8} ${top + 152} ${x + 24} ${top + 144}`}
        stroke={BLOOD}
        strokeWidth="3"
        fill="none"
        opacity="0.5"
        strokeLinecap="round"
      />
    </g>
  );
}

/** PRP — draw, spin, inject. */
export function PrpDiagram() {
  return (
    <svg
      viewBox="0 0 640 340"
      role="img"
      aria-label="Three stages of PRP for hair: a blood sample is taken, spun in a centrifuge to separate the platelet-rich plasma from the red cells, and the plasma layer is injected into thinning areas of the scalp with fine needles."
      className="tx-svg"
    >
      <rect x="0" y="0" width="640" height="340" fill="#f8fafc" />

      {/* 1 — sample */}
      <StepBadge cx={44} cy={44} n={1} />
      <g>
        <rect x="78" y="70" width="46" height="132" rx="20" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.6" />
        <path d="M80 118 L122 118 L122 182 C122 194 112 200 101 200 C90 200 80 194 80 182 Z" fill={BLOOD} opacity="0.7" />
      </g>
      <text x="101" y="232" textAnchor="middle" fontSize="13" fontWeight="700" fill={INK}>
        Blood sample
      </text>

      {/* 2 — centrifuge, separated */}
      <StepBadge cx={214} cy={44} n={2} />
      <g>
        <rect x="248" y="70" width="46" height="132" rx="20" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.6" />
        {/* plasma */}
        <path d="M250 92 L292 92 L292 138 L250 138 Z" fill="#fcd34d" opacity="0.75" />
        {/* buffy coat — the platelets */}
        <rect x="250" y="138" width="42" height="9" fill="#ffffff" opacity="0.9" />
        {/* red cells */}
        <path d="M250 147 L292 147 L292 182 C292 194 282 200 271 200 C260 200 250 194 250 182 Z" fill={BLOOD} opacity="0.75" />
      </g>
      {/* spin arrows */}
      <g stroke={ACCENT} strokeWidth="2" fill="none" opacity="0.6">
        <path d="M318 108 C336 122 336 150 318 164" />
        <path d="M312 156 L318 168 L326 158" />
      </g>
      <text x="271" y="232" textAnchor="middle" fontSize="13" fontWeight="700" fill={INK}>
        Spun to separate
      </text>
      <Callout x={318} y={106} lines={["Platelet-rich", "plasma"]} colour="#b45309" />

      {/* 3 — injected into the scalp */}
      <StepBadge cx={412} cy={44} n={3} />
      <g transform="translate(0 46)">
        <rect x="440" y="96" width="200" height="30" fill="#f6e3d8" />
        <rect x="440" y="126" width="200" height="96" fill="#ecd0c2" />
        <rect x="440" y="222" width="200" height="40" fill="#dcb8a6" />
        <Follicle x={496} top={96} />
        <Follicle x={584} top={96} />
        <Needle x={540} toY={168} fromY={54} width={2.6} />
        <ellipse cx="540" cy="176" rx="30" ry="16" fill="#fcd34d" opacity="0.45" />
        <ellipse cx="540" cy="176" rx="14" ry="9" fill="#fcd34d" opacity="0.7" />
      </g>
      <text x="540" y="322" textAnchor="middle" fontSize="13" fontWeight="700" fill={INK}>
        Injected into thinning areas
      </text>
    </svg>
  );
}

/** Hair mesotherapy — shallow nutrient deposits across the thinning area. */
export function HairMesotherapyDiagram() {
  const injections = [190, 290, 390, 490];

  return (
    <svg
      viewBox="0 0 640 340"
      role="img"
      aria-label="Cross-section of the scalp showing shallow micro-injections placing a nutrient solution around the hair follicles across the thinning area."
      className="tx-svg"
    >
      <SkinLayers labels={false} />

      <g
        fontSize="11"
        fontWeight="700"
        fill={INK}
        opacity="0.5"
        letterSpacing="0.08em"
      >
        <text x="14" y="121">SCALP SURFACE</text>
        <text x="14" y="240">FOLLICLE DEPTH</text>
      </g>

      <Follicle x={240} />
      <Follicle x={340} />
      <Follicle x={440} />

      {injections.map((x, index) => (
        <g key={x}>
          <Needle x={x} toY={144} fromY={index % 2 === 0 ? 28 : 42} width={2.4} />
          <ellipse cx={x} cy={152} rx="26" ry="13" fill={ACCENT} opacity="0.2" />
          <ellipse cx={x} cy={152} rx="11" ry="7" fill={ACCENT} opacity="0.4" />
          <circle cx={x - 10} cy={134} r="3" fill={AQUA} opacity="0.85" />
        </g>
      ))}

      {/* Nutrients reaching the follicles */}
      <g stroke={ACCENT} strokeWidth="1.6" opacity="0.45" fill="none" strokeDasharray="4 5">
        <path d="M240 164 L240 214" />
        <path d="M340 164 L340 214" />
        <path d="M440 164 L440 214" />
      </g>

      <Callout
        x={556}
        y={104}
        lines={["Shallow micro-injections", "across the thinning area"]}
        toX={500}
        toY={120}
        anchor="end"
      />
      <Callout
        x={320}
        y={306}
        lines={["A nutrient cocktail placed around the follicles, over a course then maintenance"]}
        anchor="middle"
        colour={WARM}
      />
    </svg>
  );
}
