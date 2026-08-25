import { ACCENT, INK, SkinLayers, WARM } from "./primitives";

/**
 * The three device-delivered treatments. Each shows what the machine actually
 * does to the skin, which is the part that differs between clinics offering
 * nominally the same treatment.
 */

export function LaserHairRemovalDiagram() {
  return (
    <svg
      viewBox="0 0 640 340"
      role="img"
      aria-label="Cross-section of skin showing a laser pulse absorbed by pigment in the hair shaft, heating the follicle, while a cooling spray protects the surface."
      className="tx-svg"
    >
      <SkinLayers />

      {/* Hair shaft and follicle */}
      <path
        d="M330 96 L330 60"
        stroke={INK}
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M330 96 C330 150 322 190 326 232"
        stroke={INK}
        strokeWidth="5"
        fill="none"
        strokeLinecap="round"
      />
      <ellipse cx="326" cy="244" rx="17" ry="20" fill={INK} />
      <ellipse cx="326" cy="244" rx="17" ry="20" fill={WARM} opacity="0.55" />

      {/* Heat at the bulb */}
      <circle cx="326" cy="244" r="34" fill={WARM} opacity="0.16" />
      <circle cx="326" cy="244" r="50" fill={WARM} opacity="0.08" />

      {/* Laser beam */}
      <path
        d="M330 18 L330 232"
        stroke={ACCENT}
        strokeWidth="9"
        strokeLinecap="round"
        opacity="0.28"
      />
      <path
        d="M330 18 L330 232"
        stroke={ACCENT}
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Cooling spray at the surface */}
      <g fill="#38bdf8">
        <circle cx="286" cy="86" r="4" />
        <circle cx="272" cy="74" r="3" />
        <circle cx="300" cy="72" r="2.5" />
        <circle cx="374" cy="84" r="4" />
        <circle cx="390" cy="72" r="3" />
        <circle cx="362" cy="70" r="2.5" />
      </g>

      <g fontSize="12.5" fontWeight="600" fill={INK}>
        <text x="404" y="44">Light pulse</text>
        <text x="404" y="90" fill="#0369a1">Cooling protects the surface</text>
        <text x="404" y="250">Pigment absorbs the light</text>
        <text x="404" y="270" opacity="0.7">and the follicle is heated</text>
      </g>
      <path d="M398 40 L346 26" stroke={INK} strokeWidth="1" opacity="0.4" />
      <path d="M398 86 L384 84" stroke={INK} strokeWidth="1" opacity="0.4" />
      <path d="M398 246 L360 244" stroke={INK} strokeWidth="1" opacity="0.4" />
    </svg>
  );
}

export function RfMicroneedlingDiagram() {
  const needles = [250, 320, 390];

  return (
    <svg
      viewBox="0 0 640 340"
      role="img"
      aria-label="Cross-section of skin showing insulated microneedles delivering radiofrequency energy at their tips in the dermis, below the surface."
      className="tx-svg"
    >
      <SkinLayers />

      {/* Handpiece */}
      <rect x="222" y="26" width="196" height="44" rx="10" fill={INK} />
      <text
        x="320"
        y="53"
        textAnchor="middle"
        fontSize="12"
        fontWeight="700"
        fill="#ffffff"
        letterSpacing="0.1em"
      >
        HANDPIECE
      </text>

      {needles.map((x) => (
        <g key={x}>
          {/* Insulated shaft — no energy released through the epidermis */}
          <rect x={x - 4} y="70" width="8" height="112" rx="3" fill="#64748b" />
          {/* Uninsulated tip */}
          <path
            d={`M${x - 4} 182 L${x + 4} 182 L${x} 206 Z`}
            fill={WARM}
          />
          {/* Energy at the tip only */}
          <circle cx={x} cy="198" r="26" fill={WARM} opacity="0.14" />
          <circle cx={x} cy="198" r="15" fill={WARM} opacity="0.22" />
        </g>
      ))}

      {/* Collagen remodelling, drawn as new fibres */}
      <g stroke={ACCENT} strokeWidth="2" opacity="0.5" fill="none">
        <path d="M236 232 C266 222 296 244 326 232" />
        <path d="M296 254 C326 244 356 266 396 252" />
        <path d="M254 214 C284 206 312 224 344 214" />
      </g>

      <g fontSize="12.5" fontWeight="600" fill={INK}>
        <text x="440" y="120">Insulated shaft —</text>
        <text x="440" y="138" opacity="0.7">no energy at the surface</text>
        <text x="440" y="196" fill={WARM}>RF released at the tip</text>
        <text x="440" y="248" fill={ACCENT}>Collagen rebuilds</text>
        <text x="440" y="266" opacity="0.7">over the following weeks</text>
      </g>
      <path d="M434 128 L398 130" stroke={INK} strokeWidth="1" opacity="0.4" />
      <path d="M434 192 L416 196" stroke={INK} strokeWidth="1" opacity="0.4" />
      <path d="M434 244 L400 246" stroke={INK} strokeWidth="1" opacity="0.4" />
    </svg>
  );
}

export function HydraFacialDiagram() {
  const stages = [
    { x: 106, label: "Cleanse", detail: "Exfoliate the surface" },
    { x: 320, label: "Extract", detail: "Lift congestion by vacuum" },
    { x: 534, label: "Hydrate", detail: "Infuse serum" },
  ];

  return (
    <svg
      viewBox="0 0 640 340"
      role="img"
      aria-label="Three stages of a HydraFacial: the surface is exfoliated, congestion is lifted from the pore under vacuum, then serum is infused into the cleared skin."
      className="tx-svg"
    >
      <SkinLayers labels={false} />

      {stages.map((stage, index) => (
        <g key={stage.label}>
          {/* Tip */}
          <path
            d={`M${stage.x - 30} 40 L${stage.x + 30} 40 L${stage.x + 16} 88 L${stage.x - 16} 88 Z`}
            fill={INK}
          />
          <rect
            x={stage.x - 17}
            y="86"
            width="34"
            height="8"
            rx="3"
            fill={ACCENT}
          />

          {/* Pore */}
          <path
            d={`M${stage.x - 11} 96 C${stage.x - 9} 140 ${stage.x - 6} 166 ${stage.x - 5} 186
                L${stage.x + 5} 186 C${stage.x + 6} 166 ${stage.x + 9} 140 ${stage.x + 11} 96 Z`}
            fill="#ffffff"
            opacity="0.75"
          />

          {index === 0 && (
            <g fill={WARM} opacity="0.75">
              <circle cx={stage.x} cy="150" r="7" />
              <circle cx={stage.x - 1} cy="172" r="5" />
            </g>
          )}
          {index === 1 && (
            <g>
              <circle cx={stage.x} cy="112" r="7" fill={WARM} opacity="0.75" />
              <path
                d={`M${stage.x} 150 L${stage.x} 106`}
                stroke={ACCENT}
                strokeWidth="2.5"
                markerEnd=""
                opacity="0.8"
              />
              <path
                d={`M${stage.x - 6} 116 L${stage.x} 104 L${stage.x + 6} 116`}
                stroke={ACCENT}
                strokeWidth="2.5"
                fill="none"
                strokeLinecap="round"
              />
            </g>
          )}
          {index === 2 && (
            <g fill="#38bdf8">
              <circle cx={stage.x} cy="118" r="5" />
              <circle cx={stage.x - 2} cy="142" r="4" />
              <circle cx={stage.x + 2} cy="164" r="3.5" />
            </g>
          )}

          <text
            x={stage.x}
            y="238"
            textAnchor="middle"
            fontSize="15"
            fontWeight="800"
            fill={INK}
          >
            {stage.label}
          </text>
          <text
            x={stage.x}
            y="258"
            textAnchor="middle"
            fontSize="12"
            fontWeight="500"
            fill={INK}
            opacity="0.65"
          >
            {stage.detail}
          </text>
        </g>
      ))}

      {/* Sequence arrows */}
      <g stroke={INK} strokeWidth="1.5" opacity="0.3" fill="none">
        <path d="M170 232 L250 232" />
        <path d="M244 227 L252 232 L244 237" />
        <path d="M384 232 L464 232" />
        <path d="M458 227 L466 232 L458 237" />
      </g>
    </svg>
  );
}
