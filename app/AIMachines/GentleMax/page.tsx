import type { Metadata } from "next";
import { SITE_NAME, OG_IMAGE, getSiteUrl } from "@/lib/site";
import { MachinePage } from "../machine-page";
import { MACHINES, machineHref } from "@/lib/machines";

const machine = MACHINES.GentleMax;
const canonical = machineHref(machine.id);

const TITLE = "Laser Hair Removal by Candela";
const DESCRIPTION =
  "Candela GentleMax Pro laser hair removal in Deira, Dubai. The current 2026 model from the original distributor, with settings matched to your skin tone.";

const KEYWORDS = [
  "candela gentlemax pro dubai",
  "candela laser hair removal deira",
  "gentlemax pro 2026 dubai",
  "medical laser hair removal dubai",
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

export default function GentleMaxPage() {
  return <MachinePage machine={machine} />;
}
