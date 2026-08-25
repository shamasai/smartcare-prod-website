/**
 * WhatsApp deep links.
 *
 * Every WhatsApp link on the site is built here, so each one arrives with a
 * message already typed and a line that identifies it as a website enquiry —
 * reception can tell a web lead from a walk-in question at a glance, and knows
 * which page the person was reading when they tapped.
 *
 * The message looks like this in the composer:
 *
 *   Hi Smart Care, I'm interested in Profhilo.
 *
 *   Sent from smartcareclinic.ae · /aesthetics/profhilo
 */

export const WHATSAPP_NUMBER = "97143793562";

/** Human-readable, matches the number in the header and footer. */
export const WHATSAPP_DISPLAY = "+971 (0) 4379 3562";

const SITE_HOST = "smartcareclinic.ae";

export interface WhatsAppOptions {
  /**
   * What the person is asking about — a treatment, a doctor, a department.
   * Left out, the message reads "interested in your services".
   */
  topic?: string | null;
  /** The page they tapped from, e.g. "/aesthetics/profhilo". */
  path?: string | null;
}

/**
 * Build a wa.me link with the message pre-filled.
 *
 * Passing nothing gives the generic enquiry, which is what the floating button
 * uses on pages with no obvious subject.
 */
export function whatsappHref({ topic, path }: WhatsAppOptions = {}): string {
  const subject = topic?.trim() ? topic.trim() : "your services";

  // Paths arrive URL-encoded from dynamic routes; reception should read
  // "/departments/Obstetrics and Gynaecology", not "%20" noise.
  let readablePath = "";
  if (path) {
    try {
      readablePath = decodeURIComponent(path);
    } catch {
      readablePath = path;
    }
  }

  const lines = [
    `Hi Smart Care, I'm interested in ${subject}.`,
    "",
    `Sent from ${SITE_HOST}${readablePath ? ` · ${readablePath}` : ""}`,
  ];

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    lines.join("\n"),
  )}`;
}

/** `tel:` link for the same number, so the two never drift apart. */
export const TELEPHONE_HREF = `tel:+${WHATSAPP_NUMBER}`;
