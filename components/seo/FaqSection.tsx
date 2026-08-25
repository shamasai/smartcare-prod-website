"use client";

import { useState } from "react";
import type { ServiceFaq } from "@/lib/services";

/**
 * The visible FAQ list that FAQPage structured data is generated from.
 *
 * Both come from the same `ServiceFaq[]`, which is the point: Google treats
 * FAQPage markup describing questions a user cannot see on the page as a
 * structured-data violation. Answers are therefore present in the
 * server-rendered HTML whether or not their panel is open — collapsed panels
 * use the `hidden` attribute, so crawlers and assistive technology reach every
 * answer while the accordion still behaves like an accordion.
 *
 * Styling comes from the `.faq*` classes in app/aesthetics/aesthetics.css, so
 * this renders correctly anywhere inside the `.sa` design system.
 */
export function FaqSection({
  faqs,
  idPrefix = "faq",
}: {
  faqs: ServiceFaq[];
  /** Distinguishes ids when more than one list appears on a page. */
  idPrefix?: string;
}) {
  // The design opens the first question by default.
  const [open, setOpen] = useState(0);

  if (faqs.length === 0) return null;

  return (
    <div className="faq-list">
      {faqs.map((faq, index) => {
        const isOpen = open === index;
        const questionId = `${idPrefix}-q-${index}`;
        const answerId = `${idPrefix}-a-${index}`;

        return (
          <div className="faq" key={faq.question}>
            <button
              type="button"
              className="faq__q"
              aria-expanded={isOpen}
              aria-controls={answerId}
              id={questionId}
              onClick={() => setOpen(isOpen ? -1 : index)}
            >
              <span>{faq.question}</span>
              <span className="faq__mark" aria-hidden="true">
                {isOpen ? "−" : "+"}
              </span>
            </button>
            <p
              className="faq__a"
              id={answerId}
              role="region"
              aria-labelledby={questionId}
              hidden={!isOpen}
            >
              {faq.answer}
            </p>
          </div>
        );
      })}
    </div>
  );
}
