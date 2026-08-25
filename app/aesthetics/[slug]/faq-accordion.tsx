"use client";

import { useState } from "react";
import type { Faq } from "@/lib/aesthetics-data";

/**
 * The FAQ list. Answers are in the server-rendered HTML whether or not their
 * panel is open — they are hidden with the `hidden` attribute, so crawlers and
 * assistive technology still reach every answer, and the FAQPage structured
 * data on the page matches what is in the markup.
 */
export function FaqAccordion({ faqs }: { faqs: Faq[] }) {
  // The design opens the first question by default.
  const [open, setOpen] = useState(0);

  return (
    <div className="faq-list">
      {faqs.map((faq, index) => {
        const isOpen = open === index;

        return (
          <div className="faq" key={faq.q}>
            <button
              type="button"
              className="faq__q"
              aria-expanded={isOpen}
              aria-controls={`faq-a-${index}`}
              id={`faq-q-${index}`}
              onClick={() => setOpen(isOpen ? -1 : index)}
            >
              <span>{faq.q}</span>
              <span className="faq__mark" aria-hidden="true">
                {isOpen ? "−" : "+"}
              </span>
            </button>
            <p
              className="faq__a"
              id={`faq-a-${index}`}
              role="region"
              aria-labelledby={`faq-q-${index}`}
              hidden={!isOpen}
            >
              {faq.a}
            </p>
          </div>
        );
      })}
    </div>
  );
}
