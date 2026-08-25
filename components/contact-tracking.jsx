"use client";

import { useEffect } from "react";

/**
 * Pushes the clinic's real conversions into the GTM dataLayer.
 *
 * Google Tag Manager was measuring page views and nothing else — the actions
 * that actually matter here (tapping WhatsApp, tapping the phone number) were
 * invisible, so there was no way to tell which pages produce enquiries or to
 * mark them as conversions in GA4 or Google Ads.
 *
 * One delegated listener covers every link on the site, including links added
 * later, rather than each one having to remember to fire an event.
 *
 * In GTM: create a Custom Event trigger on `whatsapp_click` / `phone_click`,
 * point a GA4 Event tag at it, and mark it as a key event in GA4.
 */
export function ContactTracking() {
  useEffect(() => {
    function onClick(event) {
      const link = event.target?.closest?.("a[href]");
      if (!link) return;

      const href = link.getAttribute("href") || "";
      const isWhatsApp = href.includes("wa.me") || href.includes("api.whatsapp.com");
      const isPhone = href.startsWith("tel:");
      if (!isWhatsApp && !isPhone) return;

      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: isWhatsApp ? "whatsapp_click" : "phone_click",
        contact_method: isWhatsApp ? "whatsapp" : "phone",
        // Where on the page it was tapped: the floating button, a treatment
        // page's booking rail, a doctor card, and so on.
        contact_source: link.dataset.waSource || "inline-link",
        page_path: window.location.pathname,
        link_url: href,
      });
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
