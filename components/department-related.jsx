import Link from "next/link";
import Image from "next/image";
import { getDepartmentRelated } from "@/lib/department-links";
import { packageHref, priceLabel } from "@/lib/packages";
import { treatmentHref } from "@/lib/aesthetics-data";
import { formatFee, initials } from "@/lib/doctors-catalogue";

function doctorHref(name) {
  return `/doctors/${encodeURIComponent(name)}`;
}

/**
 * The clinicians who work in this department.
 *
 * Names come from lib/department-links.ts rather than each doctor's own
 * `department` field, because several work across more than one — the GPs with
 * an aesthetics privilege belong on the dermatology page as well as their own.
 */
function DoctorStrip({ doctors }) {
  if (doctors.length === 0) return null;

  return (
    <>
      <h3 className="mt-9 text-lg font-bold">Who you would see</h3>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {doctors.map((doctor) => {
          const fee = formatFee(doctor.fee);

          return (
            <li key={doctor.name}>
              <Link
                href={doctorHref(doctor.name)}
                className="flex h-full items-center gap-4 rounded-xl border border-[#e5e9f0] bg-white p-4 transition-shadow hover:shadow-[0_8px_20px_rgba(0,0,0,0.08)]"
              >
                <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full bg-[#e8f2fa]">
                  {doctor.photo ? (
                    <Image
                      src={doctor.photo}
                      alt={doctor.name}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  ) : (
                    <span className="flex h-full w-full items-center justify-center text-lg font-extrabold text-[#3da2da]">
                      {initials(doctor.name)}
                    </span>
                  )}
                </span>
                <span className="min-w-0">
                  <span className="block font-bold text-[#1a2b4b]">
                    {doctor.name}
                  </span>
                  <span className="block text-sm text-muted-foreground">
                    {doctor.specialty}
                  </span>
                  <span className="mt-1 block text-xs font-semibold text-brand-blue">
                    {doctor.experience ? `${doctor.experience} · ` : ""}
                    {fee ? `Consultation ${fee}` : "See profile"}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}

/**
 * The packages, treatments and clinicians a department should send people to.
 *
 * A department page is where someone lands after searching "gynaecologist
 * Dubai" or "dermatologist Deira" — at which point the packages and the people
 * are the most useful next click, and neither was previously offered. Renders
 * nothing for a department with no mapping.
 */
export function DepartmentRelated({ departmentName }) {
  const related = getDepartmentRelated(departmentName);

  if (!related) return null;

  const { packages, treatments, doctors, intro, priceLink } = related;

  return (
    <section className="w-full pb-12 md:pb-[20px]">
      <div className="container px-4 md:px-6">
        <h2 className="text-2xl font-bold">Packages, treatments &amp; team</h2>
        {intro && (
          <p className="mt-2 max-w-[760px] text-muted-foreground">{intro}</p>
        )}

        {priceLink && (
          <p className="mt-4">
            <Link
              href={priceLink.href}
              className="inline-flex items-center rounded-full bg-brand-red px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-red/90"
            >
              {priceLink.label} &rarr;
            </Link>
          </p>
        )}

        {packages.length > 0 && (
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {packages.map((pkg) => (
              <li key={pkg.slug}>
                <Link
                  href={packageHref(pkg.slug)}
                  className="flex h-full flex-col rounded-xl border border-[#e5e9f0] bg-white p-5 transition-shadow hover:shadow-[0_8px_20px_rgba(0,0,0,0.08)]"
                >
                  <span className="flex items-start justify-between gap-3">
                    <span className="font-bold text-[#1a2b4b]">{pkg.name}</span>
                    <span className="shrink-0 rounded-md bg-[#eef6ff] px-2.5 py-1 text-xs font-semibold text-[#2c7be5]">
                      {priceLabel(pkg)}
                    </span>
                  </span>
                  <span className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {pkg.description}
                  </span>
                  <span className="mt-3 text-sm font-semibold text-brand-red">
                    What&apos;s included &rarr;
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}

        {treatments.length > 0 && (
          <>
            <h3 className="mt-9 text-lg font-bold">Related treatments</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {treatments.map((treatment) => (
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
          </>
        )}

        <DoctorStrip doctors={doctors} />
      </div>
    </section>
  );
}
