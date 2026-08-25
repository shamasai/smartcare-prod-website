/**
 * Educational mechanism diagrams — one per treatment.
 *
 * Original drawings, not sourced imagery. The alternative was hosting a
 * manufacturer's before-and-after photographs: those are copyrighted marketing
 * assets licensed to their customers through a rep or portal, they show other
 * clinics' patients, and DHA rules restrict before-and-after imagery in
 * medical advertising in any case. A schematic of the mechanism needs no
 * licence, depicts no patient, and cannot be read as a promised outcome.
 *
 * Inline SVG rather than files in /public: they stay sharp at any size, cost
 * no extra request, and can be corrected in a text editor when a protocol
 * changes.
 *
 * Every caption carries RESULTS_DISCLAIMER, rendered from the constant in
 * lib/aesthetics-data.ts rather than typed per treatment.
 */

import type { JSX } from "react";
import { RESULTS_DISCLAIMER } from "@/lib/aesthetics-data";
import {
  HydraFacialDiagram,
  LaserHairRemovalDiagram,
  RfMicroneedlingDiagram,
} from "./illustrations/devices";
import {
  JalaproDiagram,
  MesotherapyDiagram,
  ProfhiloDiagram,
} from "./illustrations/skin-boosters";
import { BotoxDiagram, FillersDiagram } from "./illustrations/injectables";
import { IvDripDiagram, WeightLossDiagram } from "./illustrations/wellness";
import { HairMesotherapyDiagram, PrpDiagram } from "./illustrations/hair";

interface Illustration {
  Diagram: () => JSX.Element;
  /** What the diagram shows, in plain language, under the picture. */
  caption: string;
}

const ILLUSTRATIONS: Record<string, Illustration> = {
  profhilo: {
    Diagram: ProfhiloDiagram,
    caption:
      "How Profhilo works: hyaluronic acid placed just under the skin spreads through the tissue rather than holding a shape, drawing in water immediately and prompting the skin's own collagen over the following weeks.",
  },
  jalupro: {
    Diagram: JalaproDiagram,
    caption:
      "How Jalupro works: amino acids delivered into the dermis give fibroblasts the raw material for new collagen, while the hyaluronic acid hydrates straight away. The effect is cumulative across a course.",
  },
  mesotherapy: {
    Diagram: MesotherapyDiagram,
    caption:
      "How mesotherapy works: a series of very superficial micro-injections places vitamins and hyaluronic acid where the skin can use them directly, and the micro-injuries themselves prompt a mild repair response.",
  },
  botox: {
    Diagram: BotoxDiagram,
    caption:
      "How Botox works: at the junction between nerve and muscle, the release of the signalling chemical is blocked, so the treated muscle does not contract and the lines it creates soften. Nerve signalling returns gradually over three to four months.",
  },
  fillers: {
    Diagram: FillersDiagram,
    caption:
      "How dermal filler works: hyaluronic acid gel is placed at a chosen depth, where it gives structure and supports the tissue above it. The gel also attracts water, so the result settles as swelling resolves.",
  },
  "iv-revitalife": {
    Diagram: IvDripDiagram,
    caption:
      "How an IV infusion works: after assessment and any blood tests, a cannula in a vein delivers the chosen formulation straight into the bloodstream over about forty-five minutes, with a nurse monitoring throughout.",
  },
  "laser-hair-removal": {
    Diagram: LaserHairRemovalDiagram,
    caption:
      "How laser hair removal works: light is absorbed by the pigment in the hair and converted to heat at the follicle, while surface cooling protects the skin.",
  },
  "rf-microneedling": {
    Diagram: RfMicroneedlingDiagram,
    caption:
      "How RF microneedling works: insulated needles carry radiofrequency energy past the surface and release it at the tip, in the deeper layer where collagen is remodelled.",
  },
  hydrafacial: {
    Diagram: HydraFacialDiagram,
    caption:
      "How a HydraFacial works: the surface is exfoliated, pore congestion is lifted under vacuum rather than squeezed, and serum is infused into the cleared skin.",
  },
  "weight-loss": {
    Diagram: WeightLossDiagram,
    caption:
      "How the weight-loss pathway works: assessment and bloods first, then a plan with a target rate of loss and a review schedule. Any medication is started low and titrated with monitoring at each step.",
  },
  "prp-hair-restoration": {
    Diagram: PrpDiagram,
    caption:
      "How PRP for hair works: a blood sample is spun in a centrifuge to separate the platelet-rich plasma, which is then injected into thinning areas of the scalp with very fine needles.",
  },
  "hair-mesotherapy": {
    Diagram: HairMesotherapyDiagram,
    caption:
      "How hair mesotherapy works: a nutrient solution is placed by shallow micro-injection around the follicles across the thinning area, over a course followed by maintenance.",
  },
};

/** True when a diagram exists — used by the audit and by tests. */
export function hasIllustration(slug: string): boolean {
  return Object.prototype.hasOwnProperty.call(ILLUSTRATIONS, slug);
}

export function TreatmentIllustration({ slug }: { slug: string }) {
  const entry = ILLUSTRATIONS[slug];
  if (!entry) return null;

  const { Diagram, caption } = entry;

  return (
    <div>
      <h2>How it works, in a picture</h2>
      <figure className="tx-figure">
        <Diagram />
        <figcaption className="tx-caption">
          <span className="tx-caption__text">{caption}</span>
          <span className="tx-caption__source">
            Illustration by Smart Care Polyclinic — a schematic of the
            mechanism, not a photograph of a patient.
          </span>
          <span className="tx-caption__legal">{RESULTS_DISCLAIMER}</span>
        </figcaption>
      </figure>
    </div>
  );
}
