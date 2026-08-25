import { existsSync, statSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import Link from "next/link";
import {
  DOCTOR_PROFILES,
  initials,
  type DoctorProfile,
} from "@/lib/doctors-catalogue";

/**
 * Who actually performs a treatment, and a photograph of the room it happens
 * in.
 *
 * Both halves are assets the clinic already owns and already publishes — the
 * team portraits from /public/Team and the licensed lifestyle photography from
 * the homepage carousel. Nothing here is sourced from a supplier, so there is
 * no licence to chase and nobody else's patient on the page.
 */

/** Names are canonical, matching lib/doctors-catalogue.ts. */
/**
 * The two GPs hold the same aesthetics privilege and deliver the same list, so
 * they are always named together — listing one without the other would imply a
 * difference in what they can do.
 */
const GP_AESTHETICS = ["Dr. Sanobar Khan", "Dr. Rabia Umar"];

const PERFORMED_BY: Record<string, string[]> = {
  profhilo: ["Dr. Shima Elamin", ...GP_AESTHETICS],
  jalupro: ["Dr. Shima Elamin", ...GP_AESTHETICS],
  mesotherapy: ["Dr. Shima Elamin", ...GP_AESTHETICS],
  botox: ["Dr. Shima Elamin", ...GP_AESTHETICS],
  fillers: ["Dr. Shima Elamin", ...GP_AESTHETICS],
  "laser-hair-removal": ["Rhea Espiritu"],
  "rf-microneedling": ["Dr. Shima Elamin", "Rhea Espiritu", ...GP_AESTHETICS],
  hydrafacial: ["Rhea Espiritu", ...GP_AESTHETICS],
  "iv-revitalife": ["Dr. Mehak Muhammad Hanif", "Dr. Amani Elshikh"],
  "weight-loss": ["Dr. Mehak Muhammad Hanif"],
  "prp-hair-restoration": ["Dr. Shima Elamin", ...GP_AESTHETICS],
  "hair-mesotherapy": ["Dr. Shima Elamin", ...GP_AESTHETICS],
};

/**
 * Where a treatment's hero photograph comes from.
 *
 * Files live in /public/treatments named after the slug, so adding one is a
 * drop-in. Two kinds are handled, told apart by extension:
 *
 *   .png  a cut-out on a transparent background. Composites straight onto the
 *         hero gradient with nothing behind it, which is what "blended" means
 *         here.
 *   .jpg  a rectangular studio photo, kept behind a long gradient fade. The
 *         white background on these cannot be removed automatically without
 *         shredding the white gloves and towels sitting against it, so they
 *         need re-exporting on a transparent background to become cut-outs.
 */
export interface TreatmentPhoto {
  src: string;
  alt: string;
  /** True for a transparent cut-out; false for a rectangular photo. */
  cutout: boolean;
}

/**
 * Overrides, for anything that does not follow the slug convention.
 *
 * Empty: every treatment now has a file named after its slug, so the lookup
 * below finds all twelve without a map to keep in step.
 */
const EXPLICIT_PHOTO: Record<string, string> = {};

const EXTENSIONS = [".png", ".webp", ".jpg", ".jpeg"];

/**
 * A short version stamp derived from the file's size and modification time.
 *
 * Replacing an image while keeping its filename leaves the old picture cached
 * — by Next's image optimiser, by the CDN and by every visitor's browser, all
 * of which key on the URL. Appending this stamp changes the URL whenever the
 * bytes change, so a swapped-in file appears immediately and an unchanged one
 * still caches for a year.
 */
function versionOf(absolutePath: string): string {
  try {
    const stat = statSync(absolutePath);
    return (stat.size ^ Math.trunc(stat.mtimeMs)).toString(36);
  } catch {
    return "0";
  }
}

function toPhoto(file: string, slug: string): TreatmentPhoto {
  const absolute = join(process.cwd(), "public", "treatments", file);
  return {
    src: `/treatments/${file}?v=${versionOf(absolute)}`,
    alt: `${slug.replace(/-/g, " ")} at Smart Care Polyclinic, Deira, Dubai`,
    cutout: file.toLowerCase().endsWith(".png"),
  };
}

/**
 * The hero photograph for a treatment, or null.
 *
 * Runs on the server while the page is statically generated, so the file
 * check costs nothing at request time.
 */
export function getTreatmentPhoto(slug: string): TreatmentPhoto | null {
  const override = EXPLICIT_PHOTO[slug];
  if (
    override &&
    existsSync(join(process.cwd(), "public", "treatments", override))
  ) {
    return toPhoto(override, slug);
  }

  for (const extension of EXTENSIONS) {
    const file = `${slug}${extension}`;
    if (existsSync(join(process.cwd(), "public", "treatments", file))) {
      return toPhoto(file, slug);
    }
  }
  return null;
}

function doctorHref(name: string): string {
  return `/doctors/${encodeURIComponent(name)}`;
}

/**
 * No consultation fee here on purpose: this block answers "who will treat me",
 * and the fee is already on the booking rail and the doctor's own profile.
 * Repeating it turned a credibility panel into a third price tag.
 */
function ClinicianCard({ doctor }: { doctor: DoctorProfile }) {
  return (
    <Link className="clinician" href={doctorHref(doctor.name)}>
      <span className="clinician__photo">
        {doctor.photo ? (
          <Image
            src={doctor.photo}
            alt={doctor.name}
            fill
            sizes="72px"
            className="clinician__img"
          />
        ) : (
          <span className="clinician__initials">{initials(doctor.name)}</span>
        )}
      </span>
      <span className="clinician__body">
        <span className="clinician__name">{doctor.name}</span>
        <span className="clinician__role">{doctor.specialty}</span>
        {doctor.experience && (
          <span className="clinician__meta">{doctor.experience}</span>
        )}
      </span>
    </Link>
  );
}

/** The clinicians who deliver a treatment. */
export function TreatmentTeam({ slug }: { slug: string }) {
  const names = PERFORMED_BY[slug];
  if (!names?.length) return null;

  const doctors = names.flatMap((name) => {
    const match = DOCTOR_PROFILES.find((doctor) => doctor.name === name);
    return match ? [match] : [];
  });

  if (doctors.length === 0) return null;

  return (
    <div>
      <h2>Who performs this</h2>
      <p className="section-note">
        Every plan starts with a consultation. Which clinician you see depends
        on availability and on what the assessment finds.
      </p>
      <div className="clinician-grid">
        {doctors.map((doctor) => (
          <ClinicianCard doctor={doctor} key={doctor.name} />
        ))}
      </div>
    </div>
  );
}

// A rename in the catalogue would silently empty a treatment's team block.
if (process.env.NODE_ENV !== "production") {
  for (const [slug, names] of Object.entries(PERFORMED_BY)) {
    for (const name of names) {
      if (!DOCTOR_PROFILES.some((doctor) => doctor.name === name)) {
        console.error(
          `treatment-team: "${slug}" lists "${name}", who is not in ` +
            `lib/doctors-catalogue.ts.`,
        );
      }
    }
  }
}
