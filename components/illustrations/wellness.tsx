import { ACCENT, AQUA, BLOOD, Callout, INK, StepBadge, WARM } from "./primitives";

/** IV Revitalife — assessment first, then a monitored infusion into a vein. */
export function IvDripDiagram() {
  return (
    <svg
      viewBox="0 0 640 340"
      role="img"
      aria-label="Diagram of an intravenous infusion: a bag feeds through a drip chamber and line into a cannula placed in a vein in the arm, delivering fluid and vitamins directly into the bloodstream over about forty-five minutes."
      className="tx-svg"
    >
      <rect x="0" y="0" width="640" height="340" fill="#f8fafc" />

      {/* Stand */}
      <line x1="120" y1="34" x2="120" y2="300" stroke="#cbd5e1" strokeWidth="6" strokeLinecap="round" />
      <line x1="84" y1="300" x2="156" y2="300" stroke="#cbd5e1" strokeWidth="6" strokeLinecap="round" />

      {/* Bag */}
      <path
        d="M96 46 L176 46 C182 46 186 52 184 58 L166 150 C164 158 158 162 150 162 L122 162 C114 162 108 158 106 150 L88 58 C86 52 90 46 96 46 Z"
        fill={AQUA}
        opacity="0.28"
      />
      <path
        d="M96 46 L176 46 C182 46 186 52 184 58 L166 150 C164 158 158 162 150 162 L122 162 C114 162 108 158 106 150 L88 58 C86 52 90 46 96 46 Z"
        fill="none"
        stroke={ACCENT}
        strokeWidth="2"
        opacity="0.7"
      />
      <g fill={ACCENT} opacity="0.5">
        <circle cx="126" cy="86" r="5" />
        <circle cx="146" cy="100" r="4" />
        <circle cx="132" cy="118" r="4.5" />
      </g>

      {/* Drip chamber and line */}
      <rect x="126" y="162" width="18" height="34" rx="8" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.4" />
      <circle cx="135" cy="184" r="3.5" fill={AQUA} />
      <path
        d="M135 196 C135 248 190 262 260 262 L392 262"
        stroke="#94a3b8"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
      />

      {/* Arm in cross-section, with the vein */}
      <rect x="392" y="206" width="232" height="112" rx="52" fill="#f0d6c8" />
      <rect x="392" y="206" width="232" height="112" rx="52" fill="none" stroke="#c2836a" strokeWidth="2" />
      <path
        d="M404 268 C452 250 508 288 620 264"
        stroke={BLOOD}
        strokeWidth="15"
        fill="none"
        strokeLinecap="round"
        opacity="0.55"
      />

      {/* Cannula entering the vein */}
      <path d="M392 262 L440 262" stroke="#64748b" strokeWidth="5" strokeLinecap="round" />
      <rect x="424" y="252" width="22" height="20" rx="5" fill="#94a3b8" />

      {/* Flow into the bloodstream */}
      <g fill={AQUA}>
        <circle cx="484" cy="266" r="4.5" />
        <circle cx="524" cy="274" r="4" />
        <circle cx="564" cy="270" r="3.6" />
        <circle cx="600" cy="264" r="3" />
      </g>

      <Callout x={214} y={110} lines={["Formulation chosen from", "your assessment and bloods"]} toX={190} toY={110} />
      <Callout x={214} y={172} lines={["Runs over about", "forty-five minutes"]} toX={160} toY={186} colour={ACCENT} />
      <Callout
        x={410}
        y={182}
        lines={["Straight into the bloodstream"]}
        toX={470}
        toY={252}
        colour={BLOOD}
      />
      <Callout x={320} y={332} lines={["A nurse monitors you throughout"]} anchor="middle" />
    </svg>
  );
}

/**
 * Medical weight loss — the pathway, not a drug mechanism.
 *
 * Drawn as the process the page actually describes: assessment, bloods, a plan
 * with a target rate, then review. Illustrating a medication mechanism would
 * claim more than the treatment copy does, and would imply a prescription
 * before a doctor has decided on one.
 */
export function WeightLossDiagram() {
  const steps = [
    { x: 92, title: "Assess", detail: ["History, weight,", "measurements"] },
    { x: 244, title: "Bloods", detail: ["Rule out causes,", "set a baseline"] },
    { x: 396, title: "Plan", detail: ["Target rate of loss,", "review schedule"] },
    { x: 548, title: "Review", detail: ["Track, adjust,", "and plan the exit"] },
  ];

  return (
    <svg
      viewBox="0 0 640 340"
      role="img"
      aria-label="Four-step pathway for doctor-led weight loss: assessment, blood tests, a plan with a target rate of loss and a review schedule, then follow-up reviews that track progress and plan for stopping."
      className="tx-svg"
    >
      <rect x="0" y="0" width="640" height="340" fill="#f8fafc" />

      {/* Connecting track */}
      <line
        x1="92"
        y1="132"
        x2="548"
        y2="132"
        stroke={ACCENT}
        strokeWidth="2"
        strokeDasharray="7 8"
        opacity="0.4"
      />

      {steps.map((step, index) => (
        <g key={step.title}>
          <circle cx={step.x} cy="132" r="42" fill="#ffffff" stroke={ACCENT} strokeWidth="2" opacity="0.9" />
          <circle cx={step.x} cy="132" r="42" fill={ACCENT} opacity="0.07" />
          <StepBadge cx={step.x} cy={96} n={index + 1} />
          <text
            x={step.x}
            y="142"
            textAnchor="middle"
            fontSize="16"
            fontWeight="800"
            fill={INK}
          >
            {step.title}
          </text>
          {step.detail.map((line, lineIndex) => (
            <text
              key={line}
              x={step.x}
              y={206 + lineIndex * 17}
              textAnchor="middle"
              fontSize="12.5"
              fontWeight="500"
              fill={INK}
              opacity="0.68"
            >
              {line}
            </text>
          ))}
        </g>
      ))}

      {/* The loop back — reviews feed the plan */}
      <path
        d="M548 178 C548 236 396 236 396 182"
        stroke={WARM}
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path d="M390 192 L396 178 L402 192" stroke={WARM} strokeWidth="2" fill="none" strokeLinecap="round" />

      <Callout
        x={320}
        y={288}
        lines={["Any medication is started low and titrated with monitoring at each step"]}
        anchor="middle"
      />
      <Callout
        x={320}
        y={318}
        lines={["Reviews adjust the plan — including what happens when medication stops"]}
        anchor="middle"
        colour={WARM}
      />
    </svg>
  );
}
