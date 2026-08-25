import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, MapPin, Phone, Stethoscope } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE_URL, NAP, OG_IMAGE } from "@/lib/site";
import { whatsappHref } from "@/lib/whatsapp";
import { DoctorProfileExtras } from "@/components/doctor-profile-extras";
import { getDoctorDirectory, findDirectoryDoctor } from "@/lib/doctor-directory";
import { findDoctorProfile, formatFee, initials } from "@/lib/doctors-catalogue";

export const revalidate = 3600; // ISR - revalidate every hour

async function resolveDoctor(params) {
  const { id } = await params;
  const directory = await getDoctorDirectory();
  return findDirectoryDoctor(directory, id);
}

export async function generateMetadata({ params }) {
  const doctor = await resolveDoctor(params);
  if (!doctor) return { title: "Doctor not found" };

  const role = doctor.designation || doctor.specialty || "Doctor";
  // The catalogue's `focus` is written for search — it names the conditions
  // people actually type — so it outranks the CMS bio as a description.
  const profile = findDoctorProfile(doctor.name);
  const description =
    profile?.focus ||
    doctor.bio ||
    `${doctor.name}, ${role} at Smart Care Polyclinic, Deira, Dubai. Book an appointment online or on WhatsApp.`;

  // The root template appends " | Smart Care Polyclinic Dubai" (30 chars), so
  // the role is only carried when the whole title still fits a search result.
  const withRole = `${doctor.name} — ${role}`;
  const title = withRole.length <= 34 ? withRole : doctor.name;

  return {
    title,
    description: description.slice(0, 300),
    alternates: {
      canonical: `${SITE_URL}/doctors/${encodeURIComponent(doctor.name)}`,
    },
    openGraph: {
      type: "profile",
      title: `${doctor.name} | Smart Care Polyclinic Dubai`,
      description: description.slice(0, 300),
      url: `${SITE_URL}/doctors/${encodeURIComponent(doctor.name)}`,
      ...(doctor.photo && { images: [doctor.photo] }),
    },
  };
}

export default async function DoctorPage({ params }) {
  const doctor = await resolveDoctor(params);
  if (!doctor) notFound();

  const bookHref = `/appointments/book?doctor=${encodeURIComponent(doctor.id)}`;
  const feeLabel = formatFee(doctor.fee);
  // Qualifications and practice areas for the Physician schema.
  const profile = findDoctorProfile(doctor.name);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Physician",
    name: doctor.name,
    url: `${SITE_URL}/doctors/${encodeURIComponent(doctor.name)}`,
    ...(doctor.designation && { jobTitle: doctor.designation }),
    ...(doctor.photo && { image: doctor.photo }),
    ...(doctor.bio && { description: doctor.bio }),
    medicalSpecialty: doctor.specialty || undefined,
    ...(profile?.credentials?.length && {
      hasCredential: profile.credentials.map((credential) => ({
        "@type": "EducationalOccupationalCredential",
        name: credential,
      })),
    }),
    ...(profile?.treats?.length && { knowsAbout: profile.treats }),
    ...(profile?.languages?.length && { knowsLanguage: profile.languages }),
    worksFor: { "@id": `${SITE_URL}/#clinic` },
    address: {
      "@type": "PostalAddress",
      streetAddress: NAP.streetAddress,
      addressLocality: NAP.addressLocality,
      addressRegion: NAP.addressRegion,
      addressCountry: NAP.addressCountry,
    },
    telephone: NAP.telephone,
  };

  return (
    <div className="flex flex-col min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <section className="w-full bg-primary/5 py-12 md:py-16">
        <div className="container px-4 md:px-6">
          <nav
            className="mb-6 flex flex-wrap items-center gap-2 text-sm text-muted-foreground"
            aria-label="Breadcrumb"
          >
            <Link href="/" className="hover:text-brand-blue">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/doctors" className="hover:text-brand-blue">
              Doctors
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-foreground">{doctor.name}</span>
          </nav>

          <div className="grid gap-8 lg:grid-cols-[380px_1fr] lg:gap-12">
            <div className="relative mx-auto h-[380px] w-full max-w-[380px] overflow-hidden rounded-2xl bg-brand-blue/10">
              {doctor.photo ? (
                <Image
                  src={doctor.photo}
                  alt={doctor.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 380px"
                  priority
                  className="object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center font-montserrat text-6xl font-extrabold text-brand-blue/60">
                  {initials(doctor.name)}
                </div>
              )}
            </div>

            <div className="flex flex-col justify-center space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                {doctor.department && (
                  <span className="rounded-full bg-brand-red px-3 py-1 text-xs font-bold text-white">
                    {doctor.department}
                  </span>
                )}
                {feeLabel && (
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-brand-blue shadow-sm">
                    Consultation {feeLabel}
                  </span>
                )}
              </div>

              <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                {doctor.name}
              </h1>

              {doctor.designation && (
                <p className="text-xl text-brand-blue">{doctor.designation}</p>
              )}

              {doctor.bio && (
                <p className="max-w-[640px] leading-relaxed text-muted-foreground">
                  {doctor.bio}
                </p>
              )}

              <div className="flex flex-col gap-2 text-sm text-muted-foreground">
                {doctor.experience && (
                  <div className="flex items-center gap-2">
                    <CalendarDays className="h-4 w-4 text-brand-blue" />
                    <span>{doctor.experience} of experience</span>
                  </div>
                )}
                {doctor.specialty && (
                  <div className="flex items-center gap-2">
                    <Stethoscope className="h-4 w-4 text-brand-blue" />
                    <span>{doctor.specialty}</span>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-brand-blue" />
                  <span>
                    {NAP.streetAddress}, {NAP.addressLocality},{" "}
                    {NAP.addressRegion}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-brand-blue" />
                  <a href={`tel:${NAP.telephoneE164}`} className="hover:underline">
                    {NAP.telephone}
                  </a>
                </div>
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <Link href={bookHref}>
                  <Button
                    size="lg"
                    className="w-full bg-brand-blue text-white hover:bg-brand-blue/90 sm:w-auto"
                  >
                    Book an appointment
                  </Button>
                </Link>
                <a
                  href={whatsappHref({
                    topic: `booking an appointment with ${doctor.name}`,
                    path: `/doctors/${encodeURIComponent(doctor.name)}`,
                  })}
                  data-wa-source="doctor-profile"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full border-brand-blue text-brand-blue hover:bg-brand-blue/10 sm:w-auto"
                  >
                    Ask on WhatsApp
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <DoctorProfileExtras doctor={doctor} />

      <section className="w-full py-12 md:py-16">
        <div className="container px-4 md:px-6 text-center">
          <h2 className="mb-3 text-2xl font-bold tracking-tighter md:text-3xl">
            Ready to see {doctor.name}?
          </h2>
          <p className="mx-auto mb-6 max-w-[600px] text-muted-foreground">
            Pick a time that suits you — confirmation arrives by WhatsApp and
            SMS.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href={bookHref}>
              <Button size="lg" className="bg-brand-blue hover:bg-brand-blue/90">
                Book now
              </Button>
            </Link>
            <Link href="/doctors">
              <Button size="lg" variant="outline">
                All doctors
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
