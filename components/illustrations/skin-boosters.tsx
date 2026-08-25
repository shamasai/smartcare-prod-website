import {
  ACCENT,
  AQUA,
  Callout,
  INK,
  Needle,
  SkinLayers,
  WARM,
} from "./primitives";

/** Profhilo — a shallow bolus that spreads, draws water, then remodels. */
export function ProfhiloDiagram() {
  return (
    <svg
      viewBox="0 0 640 340"
      role="img"
      aria-label="Cross-section of skin showing hyaluronic acid injected just beneath the surface, spreading sideways through the tissue, drawing in water and prompting new collagen over the following weeks."
      className="tx-svg"
    >
      <SkinLayers />
      <Needle x={320} toY={150} />

      {/* The bolus spreading laterally rather than holding a shape */}
      <ellipse cx="320" cy="156" rx="118" ry="19" fill={ACCENT} opacity="0.16" />
      <ellipse cx="320" cy="156" rx="74" ry="14" fill={ACCENT} opacity="0.26" />
      <ellipse cx="320" cy="156" rx="34" ry="10" fill={ACCENT} opacity="0.4" />
      <g stroke={ACCENT} strokeWidth="1.5" opacity="0.5" fill="none">
        <path d="M250 156 L214 156" />
        <path d="M222 151 L214 156 L222 161" />
        <path d="M390 156 L426 156" />
        <path d="M418 151 L426 156 L418 161" />
      </g>

      {/* Water drawn in */}
      <g fill={AQUA} opacity="0.85">
        <circle cx="268" cy="128" r="4" />
        <circle cx="300" cy="120" r="3" />
        <circle cx="348" cy="122" r="3.5" />
        <circle cx="380" cy="130" r="4" />
        <circle cx="286" cy="186" r="3.5" />
        <circle cx="356" cy="188" r="3" />
      </g>

      {/* Collagen laid down over the weeks that follow */}
      <g stroke={WARM} strokeWidth="2" opacity="0.45" fill="none">
        <path d="M232 214 C266 204 296 226 328 214" />
        <path d="M300 236 C334 226 366 246 404 232" />
      </g>

      <Callout
        x={462}
        y={110}
        lines={["Placed just under", "the skin"]}
        toX={340}
        toY={140}
      />
      <Callout
        x={462}
        y={166}
        lines={["Spreads through the tissue —", "it does not hold a shape"]}
        toX={440}
        toY={158}
        colour={ACCENT}
      />
      <Callout
        x={462}
        y={230}
        lines={["Draws in water, then", "collagen builds over weeks"]}
        toX={410}
        toY={228}
        colour={WARM}
      />
    </svg>
  );
}

/** Jalupro — amino acids as raw material for the fibroblast. */
export function JalaproDiagram() {
  return (
    <svg
      viewBox="0 0 640 340"
      role="img"
      aria-label="Cross-section of skin showing amino acids and hyaluronic acid delivered by microinjection into the dermis, where fibroblasts use the amino acids as building blocks for new collagen."
      className="tx-svg"
    >
      <SkinLayers />
      <Needle x={214} toY={162} />

      {/* Amino acids, drawn as building blocks */}
      <g fill={ACCENT}>
        {[
          [230, 176],
          [250, 166],
          [268, 182],
          [288, 170],
          [246, 192],
          [284, 196],
        ].map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width="11" height="11" rx="2.5" opacity="0.75" />
        ))}
      </g>

      {/* Fibroblast */}
      <g transform="translate(360 186)">
        <path
          d="M0 0 C22 -20 54 -14 62 4 C70 22 46 38 22 32 C2 27 -14 14 0 0 Z"
          fill="#fbbf24"
          opacity="0.35"
        />
        <path
          d="M0 0 C22 -20 54 -14 62 4 C70 22 46 38 22 32 C2 27 -14 14 0 0 Z"
          fill="none"
          stroke="#b45309"
          strokeWidth="1.6"
        />
        <ellipse cx="30" cy="10" rx="11" ry="9" fill="#b45309" opacity="0.55" />
      </g>

      {/* New collagen leaving the cell */}
      <g stroke={WARM} strokeWidth="2.2" opacity="0.6" fill="none">
        <path d="M432 196 C462 186 490 206 522 194" />
        <path d="M436 218 C466 208 494 228 526 216" />
        <path d="M440 240 C470 230 498 250 530 238" />
      </g>

      {/* Immediate hydration */}
      <g fill={AQUA} opacity="0.8">
        <circle cx="250" cy="132" r="4" />
        <circle cx="288" cy="124" r="3" />
        <circle cx="322" cy="134" r="3.5" />
      </g>

      <Callout
        x={230}
        y={112}
        lines={["Amino acids +", "hyaluronic acid"]}
        toX={226}
        toY={150}
      />
      <Callout
        x={352}
        y={286}
        lines={["Fibroblasts use them as", "the building blocks"]}
        toX={396}
        toY={230}
        colour="#b45309"
      />
      <Callout
        x={626}
        y={168}
        lines={["New collagen,", "over a course"]}
        toX={534}
        toY={196}
        colour={WARM}
        anchor="end"
      />
    </svg>
  );
}

/** Mesotherapy — many very superficial deposits across an area. */
export function MesotherapyDiagram() {
  const xs = [140, 220, 300, 380, 460, 540];

  return (
    <svg
      viewBox="0 0 640 340"
      role="img"
      aria-label="Cross-section of skin showing a series of very superficial micro-injections placing vitamins and hyaluronic acid in the upper dermis across the treatment area."
      className="tx-svg"
    >
      <SkinLayers />

      {xs.map((x, index) => (
        <g key={x}>
          <Needle x={x} toY={132} fromY={index % 2 === 0 ? 26 : 40} width={2.4} />
          <ellipse cx={x} cy={140} rx="20" ry="11" fill={ACCENT} opacity="0.22" />
          <ellipse cx={x} cy={140} rx="9" ry="6" fill={ACCENT} opacity="0.42" />
          <circle cx={x - 8} cy={124} r="3" fill={AQUA} opacity="0.9" />
          <circle cx={x + 9} cy={128} r="2.4" fill={AQUA} opacity="0.7" />
        </g>
      ))}

      {/* Mild repair response through the upper dermis */}
      <g stroke={WARM} strokeWidth="1.8" opacity="0.35" fill="none">
        <path d="M120 186 C180 176 240 196 300 184 C360 172 420 194 560 182" />
      </g>

      <Callout
        x={320}
        y={252}
        lines={[
          "Very superficial — the ingredients sit where the skin uses them",
          "and the micro-injuries themselves prompt a mild repair response",
        ]}
        anchor="middle"
      />
      <Callout
        x={104}
        y={78}
        lines={["A series of", "micro-injections"]}
        toX={136}
        toY={110}
        anchor="end"
      />
    </svg>
  );
}
