import type { Metadata } from "next";
import { SITE_NAME, OG_IMAGE, getSiteUrl } from "@/lib/site";
import { MachinePage } from "../machine-page";
import { MACHINES, machineHref } from "@/lib/machines";

const machine = MACHINES.mnRF;
const canonical = machineHref(machine.id);

const TITLE = "Microneedling RF";
const DESCRIPTION =
  "Fractional RF microneedling in Deira, Dubai on the Micro Derma Pro — radiofrequency at depth for acne scarring, pores, texture and firmness.";

const KEYWORDS = [
  "rf microneedling machine dubai",
  "micro derma pro dubai",
  "fractional rf microneedling deira",
  "acne scar machine dubai",
];

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: KEYWORDS.join(", "),
  alternates: { canonical },
  openGraph: {
    title: `${TITLE} | ${SITE_NAME}`,
    description: DESCRIPTION,
    url: `${getSiteUrl()}${canonical}`,
    type: "website",
    locale: "en_AE",
    siteName: SITE_NAME,
    images: OG_IMAGE,
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | ${SITE_NAME}`,
    description: DESCRIPTION,
  },
};

export default function MicroneedlingRfPage() {
  return <MachinePage machine={machine} />;
}
