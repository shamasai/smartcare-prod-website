import Image from "next/image";
import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { SITE_URL, OG_IMAGE } from "@/lib/site";
import { getDoctorDirectory } from "@/lib/doctor-directory";
import { formatFee, initials } from "@/lib/doctors-catalogue";
import { whatsappHref, TELEPHONE_DISPLAY, TELEPHONE_HREF } from "@/lib/whatsapp";
import { NAP } from "@/lib/site";

export const revalidate = 3600; // ISR - revalidate every hour

export const metadata = {
  title: "Our Doctors",
  description:
    "Meet our team of DHA-licensed doctors at Smart Care Polyclinic Dubai. Experienced specialists in GP, Gynaecology, and Dentistry serving Deira and Dubai.",
  alternates: {
    canonical: `${SITE_URL}/doctors`,
  },
  openGraph: {
    title: "Our Doctors | Smart Care Polyclinic Dubai",
    description:
      "Meet our team of DHA-licensed doctors at Smart Care Polyclinic Dubai. Experienced specialists serving Deira and Dubai.",
    url: `${SITE_URL}/doctors`,
    type: "website",
    images: OG_IMAGE,
  },
};

export default async function DoctorsPage() {
  const doctors = await getDoctorDirectory();

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: doctors.map((doctor, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Physician",
        name: doctor.name,
        url: `${SITE_URL}/doctors/${encodeURIComponent(doctor.name)}`,
        ...(doctor.designation && { jobTitle: doctor.designation }),
        ...(doctor.photo && { image: doctor.photo }),
        medicalSpecialty: doctor.specialty || undefined,
        worksFor: { "@id": `${SITE_URL}/#clinic` },
      },
    })),
  };

  return (
    <div className="flex flex-col min-h-screen">
      {doctors.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      )}

      {/* The old banner image had "Our Doctors" and a subtitle baked into the
          pixels, which the page then repeated as real text below — the same
          words twice, and unreadable to a screen reader in the image half.
          This is the hero the rest of the site uses. */}
      <div className="sa">
        <section className="treatment-head" aria-labelledby="doctors-title">
          <div className="sa-shell sa-shell--narrow">
            <div className="hero hero--treatment">
              <div className="hero__rule" aria-hidden="true" />
              <div className="hero__glow" aria-hidden="true" />
              <div className="hero__body">
                <p className="eyebrow eyebrow--on-dark eyebrow--wide">
                  SMART CARE POLYCLINIC · DEIRA, DUBAI
                </p>
                <h1 className="hero__title" id="doctors-title">
                  Our <span className="hero__accent">Doctors</span>
                </h1>
                <p className="hero__lede">
                  DHA-licensed doctors and specialists in Deira. Every profile
                  shows the consultation fee before you book, and booking takes
                  under a minute.
                </p>
                <div className="hero__actions">
                  <Link className="btn btn--primary" href="/appointments/book">
                    Book an appointment
                  </Link>
                  <a className="btn btn--ghost" href={TELEPHONE_HREF}>
                    Call {TELEPHONE_DISPLAY}
                  </a>
                </div>
                <p className="hero__trust">
                  <span>DHA-licensed</span>
                  <i aria-hidden="true">◆</i>
                  <span>{NAP.streetAddress}, {NAP.addressLocality}</span>
                  <i aria-hidden="true">◆</i>
                  <span>Same-day appointments</span>
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      <section className="w-full pt-12 pb-12 md:pb-16">
        <div className="container !py-0 px-4 md:px-6">

          {doctors.length === 0 ? (
            <div className="mx-auto max-w-xl rounded-lg border bg-white p-8 text-center">
              <p className="text-muted-foreground">
                Our doctor list is temporarily unavailable. Please{" "}
                <a
                  className="font-medium text-brand-blue hover:underline"
                  href="tel:+97143793562"
                >
                  call +971 (0) 4379 3562
                </a>{" "}
                or{" "}
                <a
                  className="font-medium text-brand-blue hover:underline"
                  href={whatsappHref({
                    topic: "booking with one of your doctors",
                    path: "/doctors",
                  })}
                  data-wa-source="doctors-unavailable"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  message us on WhatsApp
                </a>{" "}
                and we&apos;ll book you in.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {doctors.map((doctor) => {
                const feeLabel = formatFee(doctor.fee);

                return (
                  <div
                    key={doctor.id}
                    className="group flex flex-col overflow-hidden rounded-lg bg-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    <div className="relative h-[260px] w-full overflow-hidden bg-brand-blue/10">
                      {doctor.photo ? (
                        <Image
                          src={doctor.photo}
                          alt={doctor.name}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center font-montserrat text-4xl font-extrabold text-brand-blue/60">
                          {initials(doctor.name)}
                        </div>
                      )}

                      {doctor.department && (
                        <div className="absolute left-4 top-4 rounded-full bg-brand-red px-3 py-1 text-xs font-bold text-white">
                          {doctor.department}
                        </div>
                      )}
                      {feeLabel && (
                        <div className="absolute right-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-bold text-brand-blue shadow-md">
                          {feeLabel}
                        </div>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <h2 className="mb-1 text-xl font-bold">{doctor.name}</h2>
                      {doctor.designation && (
                        <p className="mb-3 text-sm font-medium text-brand-blue">
                          {doctor.designation}
                        </p>
                      )}
                      {doctor.bio && (
                        <p className="mb-4 line-clamp-3 text-sm text-muted-foreground">
                          {doctor.bio}
                        </p>
                      )}

                      {doctor.experience && (
                        <div className="mb-4 flex items-center text-sm text-muted-foreground">
                          <CalendarDays className="mr-2 h-4 w-4 text-brand-blue" />
                          <span>{doctor.experience} experience</span>
                        </div>
                      )}

                      <div className="mt-auto flex items-center justify-between border-t border-gray-100 pt-4">
                        <Link
                          href={`/doctors/${encodeURIComponent(doctor.name)}`}
                          className="font-medium text-brand-blue hover:underline"
                        >
                          View Profile
                        </Link>
                        <Link
                          href={`/appointments/book?doctor=${encodeURIComponent(doctor.id)}`}
                          className="rounded-md bg-brand-blue px-3 py-1.5 text-sm text-white transition-colors hover:bg-brand-red"
                        >
                          Book Now
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
