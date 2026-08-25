"use client";

import { usePathname } from "next/navigation";
import { whatsappHref } from "@/lib/whatsapp";

/**
 * The floating WhatsApp button.
 *
 * Two things it does that the old markup did not: it pre-fills the message
 * (including the page the visitor is on, so the enquiry arrives with context),
 * and it draws the logo inline instead of pulling a PNG from a third-party
 * icon CDN on every page load.
 */

/** Topics for pages where the subject is obvious from the URL. */
function topicFor(pathname) {
  if (!pathname) return null;
  if (pathname.startsWith("/aesthetics/")) return "an aesthetic treatment";
  if (pathname.startsWith("/aesthetics")) return "Smart Aesthetics treatments";
  if (pathname.startsWith("/appointments")) return "booking an appointment";
  if (pathname.startsWith("/packages")) return "your health packages";
  if (pathname.startsWith("/doctors")) return "booking with one of your doctors";
  if (pathname.startsWith("/departments/")) {
    return decodeURIComponent(pathname.split("/")[2] || "").replace(/-/g, " ");
  }
  return null;
}

export function WhatsAppFloat() {
  const pathname = usePathname();

  return (
    <a
      href={whatsappHref({ topic: topicFor(pathname), path: pathname })}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Chat with Smart Care Polyclinic on WhatsApp"
      data-wa-source="floating-button"
    >
      <svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true">
        <path
          fill="#ffffff"
          d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.297-.497.1-.198.05-.371-.025-.52-.074-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347M12.05 21.785h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884"
        />
      </svg>
    </a>
  );
}
