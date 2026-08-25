import Image from "next/image";
import {
  RESULTS_DISCLAIMER,
  type BeforeAfter as BeforeAfterData,
} from "@/lib/aesthetics-data";

/**
 * A before-and-after pair for a treatment page.
 *
 * Renders nothing unless a treatment actually declares `beforeAfter` in
 * lib/aesthetics-data.ts — which none currently do, and deliberately so: there
 * are no such photographs in the repository, and DHA advertising rules
 * restrict before-and-after imagery in medical advertising. This exists so
 * that adding the data is the only step left once the clinic has written
 * clearance and patient consent.
 *
 * Two things are enforced here rather than left to whoever adds the data: the
 * regulatory disclaimer is rendered from RESULTS_DISCLAIMER underneath every
 * pair — it is not a field anyone can shorten or omit — and both images need a
 * real alt description or nothing renders at all.
 */
export function BeforeAfter({ data }: { data?: BeforeAfterData }) {
  if (!data) return null;

  const { before, after, alt, note, credit } = data;
  if (!before || !after || !alt?.trim()) return null;

  return (
    <div>
      <h2>Before &amp; after</h2>
      <div className="ba-pair">
        <figure className="ba-shot">
          <Image
            src={before}
            alt={`Before ${alt}`}
            width={640}
            height={640}
            sizes="(max-width: 900px) 100vw, 380px"
          />
          <figcaption className="ba-shot__label">Before</figcaption>
        </figure>
        <figure className="ba-shot">
          <Image
            src={after}
            alt={`After ${alt}`}
            width={640}
            height={640}
            sizes="(max-width: 900px) 100vw, 380px"
          />
          <figcaption className="ba-shot__label">After</figcaption>
        </figure>
      </div>
      <div className="ba-note">
        {note && <p className="ba-note__detail">{note}</p>}
        {credit && <p className="ba-note__credit">{credit}</p>}
        {/* Never optional, never editable per treatment. */}
        <p className="ba-note__legal">{RESULTS_DISCLAIMER}</p>
      </div>
    </div>
  );
}
