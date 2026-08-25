import type { Metadata } from "next";
import { SITE_NAME, OG_IMAGE, getSiteUrl } from "@/lib/site";
import { MachinePage } from "../machine-page";
import { MACHINES, machineHref } from "@/lib/machines";

const machine = MACHINES.smart_ai;
const canonical = machineHref(machine.id);

const TITLE = "Smart AI HydraFacial";
const DESCRIPTION =
  "AI-assisted HydraFacial in Deira, Dubai — the German-engineered Alix platform reads your skin, then cleanses, extracts and hydrates in one session.";

const KEYWORDS = [
  "smart ai hydrafacial dubai",
  "ai hydrafacial deira",
  "alix hydrafacial dubai",
  "hydrafacial machine dubai",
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

export default function SmartAiPage() {
  return <MachinePage machine={machine} />;
}
