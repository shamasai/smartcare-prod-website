import Link from "next/link";
import Image from "next/image";
import { BadgeCheck, Languages, ShieldCheck, Video, Wallet } from "lucide-react";
import { getDepartmentRelated } from "@/lib/department-links";
import {
  DOCTOR_PROFILES,
  findDoctorProfile,
  formatFee,
  initials,
  isTelemedicineDepartment,
} from "@/lib/doctors-catalogue";
import { packageHref } from "@/lib/packages";
import { treatmentHref } from "@/lib/aesthetics-data";

/**
 * The trust half of a doctor profile.
 *
 * A name, a photo and a fee say who someone is but not why you would trust
 * them with your health. Everything below is drawn from data the clinic
 * already holds — the DHA licence it operates under, the department's own
 * treatment list, whether that department can be seen over video, and who else
 * works in it — rather than from claims about the individual that nothing in
 * the repository can support.
 *
 * Qualifications and areas of practice come from lib/doctors-catalogue.ts,
 * which is the only place they are recorded — the EMR and the CMS hold
 * neither. A clinician whose qualifications have not been confirmed shows no
 * qualification line rather than a guess.
 *
 * Still deliberately absent: languages, memberships and awards. Nothing in the
 * repository records them.
 */

function doctorHref(name) {
  return `/doctors/${encodeURIComponent(name)}`;
}

/** What a consultation with this doctor actually includes. */
function consultationNote(doctor) {
  if (doctor.fee === 0) {
    return "The consultation itself is free — a fee applies only once you and the dentist agree on treatment.";
  }
  if (doctor.department === "Obstetrics and Gynaecology") {
    return "The consultation includes an ultrasound.";
  }
  if (doctor.department === "Internal Medicine") {
    return "The consultation fee is waived when a programme is booked.";
  }
  if (doctor.department === "Dermatology" || doctor.department === "Aesthetics") {
    return "A consultation comes before any aesthetic plan, and covers what will and will not help.";
  }
  return "Bring any recent results or a list of your current medication if you have one.";
}

export function DoctorProfileExtras({ doctor }) {
  const related = doctor.department
    ? getDepartmentRelated(doctor.department)
    : null;

  // Qualifications and practice areas live in the catalogue rather than the
  // EMR or the CMS, neither of which records them.
  const profile = findDoctorProfile(doctor.name);
  const credentials = profile?.credentials ?? [];
  const treats = profile?.treats ?? [];
  const languages = profile?.languages ?? [];
  const focus = profile?.focus;

  const colleagues = DOCTOR_PROFILES.filter(
    (other) =>
      other.name !== doctor.name &&
      related?.doctors.some((listed) => listed.name === other.name),
  );

  const fee = formatFee(doctor.fee);
  const telemedicine = isTelemedicineDepartment(doctor.department);

  const assurances = [
    {
      Icon: ShieldCheck,
      title: "DHA-licensed practice",
      text: "Practising at Smart Care Polyclinic, Deira, Dubai.",
    },
    {
      Icon: Wallet,
      title: fee ? `Consultation ${fee}` : "Consultation",
      text: consultationNote(doctor),
    },
    {
      Icon: telemedicine ? Video : BadgeCheck,
      title: telemedicine ? "Available by video" : "Seen in clinic",
      text: telemedicine
        ? "This department can be seen over video where an examination is not needed."
        : "This department needs an in-person appointment — an examination, scan or treatment is part of the visit.",
    },
  ];

  return (
    <>
      {(credentials.length > 0 ||
        languages.length > 0 ||
        focus ||
        treats.length > 0) && (
        <section className="w-full py-10 md:py-12">
          <div className="container px-4 md:px-6">
            {credentials.length > 0 && (
              <>
                <h2 className="text-2xl font-bold">Qualifications</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {credentials.map((credential) => (
                    <li key={credential}>
                      <span className="inline-flex items-center gap-2 rounded-full border border-brand-blue/30 bg-brand-blue/5 px-4 py-2 text-sm font-bold text-brand-blue">
                        <BadgeCheck className="h-4 w-4" aria-hidden="true" />
                        {credential}
                      </span>
                    </li>
                  ))}
                </ul>
              </>
            )}

            {languages.length > 0 && (
              <p
                className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-muted-foreground ${
                  credentials.length > 0 ? "mt-5" : ""
                }`}
              >
                <Languages
                  className="h-4 w-4 shrink-0 text-brand-blue"
                  aria-hidden="true"
                />
                <span className="font-semibold text-[#1a2b4b]">Speaks</span>
                <span>{languages.join(", ")}</span>
              </p>
            )}

            {focus && (
              <p
                className={`max-w-[820px] leading-relaxed text-muted-foreground ${
                  credentials.length > 0 || languages.length > 0 ? "mt-5" : ""
                }`}
              >
                {focus}
              </p>
            )}

            {treats.length > 0 && (
              <>
                <h3 className="mt-8 text-lg font-bold">
                  Areas of practice
                </h3>
                <ul className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
                  {treats.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-muted-foreground"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-blue"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </section>
      )}

      <section className="w-full bg-muted/40 py-10 md:py-12">
        <div className="container px-4 md:px-6">
          <div className="grid gap-4 md:grid-cols-3">
            {assurances.map(({ Icon, title, text }) => (
              <div
                key={title}
                className="flex items-start gap-3 rounded-xl border border-[#e5e9f0] bg-white p-5"
              >
                <Icon className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue" />
                <div>
                  <p className="font-bold text-[#1a2b4b]">{title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {(related?.treatments.length || related?.packages.length) && (
        <section className="w-full py-10 md:py-12">
          <div className="container px-4 md:px-6">
            <h2 className="text-2xl font-bold">Treatments &amp; packages</h2>
            <p className="mt-2 max-w-[720px] text-muted-foreground">
              Available through {doctor.department}. Which of these suits you is
              decided at the consultation, not before it.
            </p>

            {related.treatments.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-2">
                {related.treatments.map((treatment) => (
                  <li key={treatment.slug}>
                    <Link
                      href={treatmentHref(treatment.slug)}
                      className="inline-flex rounded-full border border-[#e5e9f0] bg-white px-4 py-2 text-sm font-semibold text-[#1a2b4b] transition-colors hover:border-brand-blue hover:text-brand-blue"
                    >
                      {treatment.name}
                    </Link>
                  </li>
                ))}
              </ul>
            )}

            {related.packages.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-2">
                {related.packages.slice(0, 6).map((pkg) => (
                  <li key={pkg.slug}>
                    <Link
                      href={packageHref(pkg.slug)}
                      className="inline-flex rounded-full border border-[#eef6ff] bg-[#eef6ff] px-4 py-2 text-sm font-semibold text-[#2c7be5] transition-colors hover:bg-white"
                    >
                      {pkg.name}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}

      {colleagues.length > 0 && (
        <section className="w-full pb-10 md:pb-12">
          <div className="container px-4 md:px-6">
            <h2 className="text-2xl font-bold">Also in {doctor.department}</h2>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {colleagues.map((other) => (
                <li key={other.name}>
                  <Link
                    href={doctorHref(other.name)}
                    className="flex h-full items-center gap-4 rounded-xl border border-[#e5e9f0] bg-white p-4 transition-shadow hover:shadow-[0_8px_20px_rgba(0,0,0,0.08)]"
                  >
                    <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-[#e8f2fa]">
                      {other.photo ? (
                        <Image
                          src={other.photo}
                          alt={other.name}
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                      ) : (
                        <span className="flex h-full w-full items-center justify-center font-extrabold text-[#3da2da]">
                          {initials(other.name)}
                        </span>
                      )}
                    </span>
                    <span className="min-w-0">
                      <span className="block font-bold text-[#1a2b4b]">
                        {other.name}
                      </span>
                      <span className="block text-sm text-muted-foreground">
                        {other.specialty}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
