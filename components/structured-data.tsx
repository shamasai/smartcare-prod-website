import { JsonLd } from "@/components/seo/JsonLd";
import {
  SITE_URL,
  SITE_NAME,
  SITE_DESCRIPTION,
  NAP,
  SOCIAL,
  DEPARTMENTS,
} from "@/lib/site";

export function StructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    "@id": `${SITE_URL}/#clinic`,
    name: NAP.name,
    url: SITE_URL,
    logo: `${SITE_URL}/smartcare_logo.png`,
    image: `${SITE_URL}/smartCare_hero.jpg`,
    description: SITE_DESCRIPTION,
    address: {
      "@type": "PostalAddress",
      streetAddress: NAP.streetAddress,
      addressLocality: NAP.addressLocality,
      addressRegion: NAP.addressRegion,
      addressCountry: NAP.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: NAP.geo.latitude,
      longitude: NAP.geo.longitude,
    },
    telephone: NAP.telephone,
    email: NAP.email,
    openingHoursSpecification: NAP.openingHoursSpecification,
    identifier: {
      "@type": "PropertyValue",
      name: "MOH License",
      value: NAP.mohLicense,
    },
    sameAs: [SOCIAL.facebook, SOCIAL.instagram, SOCIAL.tiktok],
    medicalSpecialty: DEPARTMENTS.map((dept) => dept),
    department: DEPARTMENTS.map((dept) => ({
      "@type": "MedicalClinic",
      name: dept,
      url: `${SITE_URL}/departments/${encodeURIComponent(dept)}`,
      medicalSpecialty: dept,
    })),
    potentialAction: {
      "@type": "ReserveAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/appointments/book`,
        actionPlatform: [
          "http://schema.org/DesktopWebPlatform",
          "http://schema.org/MobileWebPlatform",
        ],
      },
      result: {
        "@type": "Reservation",
        name: "Medical Appointment",
      },
    },
  };

  // Rendered into the server HTML rather than injected by next/script, so
  // crawlers that do not execute JavaScript still see the clinic node every
  // other page's schema references by @id.
  return <JsonLd data={structuredData} id="clinic-schema" />;
}
