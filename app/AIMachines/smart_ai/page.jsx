import SmartAI from "../../../public/Smart_ai.png";
import Tech1 from "../../../public/tech_1.png";
import Tech2 from "../../../public/tech_2.png";
import Tech3 from "../../../public/tech_3.png";

import Image from "next/image";
import Link from "next/link";
import {
  Droplet,
  Microscope,
  SlidersHorizontal,
  SprayCan,
  Target,
} from "lucide-react";

import { SITE_URL, SITE_NAME, OG_IMAGE } from "@/lib/site";

export const metadata = {
  title: "Smart AI HydraFacial",
  description:
    "AI-assisted HydraFacial at Smart Care Polyclinic, Deira Dubai — deep cleanse, exfoliation, extraction and hydration in one session.",
  alternates: { canonical: "/AIMachines/smart_ai" },
  openGraph: {
    title: `Smart AI HydraFacial | ${SITE_NAME}`,
    description:
      "AI-assisted HydraFacial at Smart Care Polyclinic, Deira Dubai — deep cleanse, exfoliation, extraction and hydration in one session.",
    url: `${SITE_URL}/AIMachines/smart_ai`,
    type: "website",
    images: OG_IMAGE,
  },
};
export default function SmartAiPage() {
  return (
    <>
      <div className="px-4 sm:px-6 lg:px-8 py-10 mt-[7vh] mx-[3vw]">
        {/* Hero Section */}
        <div className="flex flex-wrap -mx-4 lg:-mx-6 mb-12 lg:mb-16">
          <div className="w-full lg:w-1/2 lg:pr-10 xl:pr-16 mb-8 lg:mb-0">
            <h1 className="hero-title text-4xl md:text-5xl font-bold mb-6">
              Smart AI Hydrafacial
            </h1>
            <p className="hero-desc text-lg text-gray-600 leading-relaxed">
              Experience the pinnacle of skincare innovation with{" "}
              <strong>Alix</strong>, the premium German technology redefining
              precision. Equipped with a real-time{" "}
              <strong>AI Skin Analyzer</strong> and sensitive{" "}
              <strong>AI Pressure Sensors</strong>, this system adapts every
              stroke to your skin’s unique needs. The result is a perfectly
              tailored treatment that delivers safe deep cleansing, customized
              extraction, and intense hydration for a flawless, radiant glow.
            </p>
          </div>

          <div className="w-full lg:w-1/2">
            <div className="main-machine-placeholder h-80 md:h-96 lg:h-[400px] flex items-center justify-center text-gray-400 font-semibold text-xl rounded-xl">
              <Image
                src={SmartAI}
                alt="Smart AI HydraFacial machine at Smart Care Polyclinic"
                priority
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap -mx-4 lg:-mx-6">
          {/* Left Sidebar - Key Benefits */}
          <div className="w-full lg:w-1/3 lg:pr-10 xl:pr-12 mb-10 lg:mb-0 benefits-section">
            <h3 className="text-2xl font-bold mb-6">Key Benefits</h3>
            <ul className="benefits-list space-y-5 text-gray-700 font-medium">
              <li className="flex items-center">
                <Microscope className="mr-3 h-6 w-6 shrink-0 text-blue-400" aria-hidden="true" />
                Intelligent Skin Analysis
              </li>
              <li className="flex items-center">
                <SprayCan className="mr-3 h-6 w-6 shrink-0 text-blue-400" aria-hidden="true" />
                Deep Cleansing & Exfoliation
              </li>
              <li className="flex items-center">
                <Droplet className="mr-3 h-6 w-6 shrink-0 text-blue-400" aria-hidden="true" />
                Intense Hydration
              </li>
              <li className="flex items-center">
                <Target className="mr-3 h-6 w-6 shrink-0 text-blue-400" aria-hidden="true" />
                Blackhead Extraction
              </li>
              <li className="flex items-center">
                <i className="fa-regular fa-face-smile text-blue-400 text-xl w-10 text-center mr-3"></i>
                Instant Glow & Radiance
              </li>
              <li className="flex items-center">
                <SlidersHorizontal className="mr-3 h-6 w-6 shrink-0 text-blue-400" aria-hidden="true" />
                Customized Protocols
              </li>
            </ul>
            {/* Was a <button> with no handler — it did nothing when clicked. */}
            <Link
              href="/appointments/book?treatment=HydraFacial"
              className="btn-book mt-8 w-full bg-blue-400 hover:bg-blue-500 text-white font-semibold py-4 px-6 rounded-lg transition-colors duration-200"
            >
              Book Your AI Hydrafacial
            </Link>
          </div>

          {/* Right Content - How It Works + Technology */}
          <div className="w-full lg:w-2/3 lg:pl-10 xl:pl-12">
            {/* How It Works */}
            <div className="mb-12">
              <h3 className="how-it-works-title text-2xl font-bold mb-8">
                How It Works
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
                <div>
                  <div className="step-circle mx-auto w-32 h-32 md:w-36 md:h-36 border-2 border-blue-200 rounded-full flex flex-col items-center justify-center relative p-3">
                    <span className="step-number absolute -top-3 bg-blue-400 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">
                      1
                    </span>
                    <div className="step-heading text-sm font-bold leading-tight">
                      Scan &<br />
                      Analyze
                    </div>
                    <div className="step-subtext text-xs text-gray-600 mt-1 leading-tight">
                      AI identifies
                      <br />
                      skin needs
                    </div>
                  </div>
                </div>

                <div>
                  <div className="step-circle mx-auto w-32 h-32 md:w-36 md:h-36 border-2 border-blue-200 rounded-full flex flex-col items-center justify-center relative p-3">
                    <span className="step-number absolute -top-3 bg-blue-400 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">
                      2
                    </span>
                    <div className="step-heading text-sm font-bold">
                      Customize
                    </div>
                    <div className="step-subtext text-xs text-gray-600 mt-1 leading-tight">
                      Treatment
                      <br />
                      plan tailored
                      <br />
                      to you
                    </div>
                  </div>
                </div>

                <div>
                  <div className="step-circle mx-auto w-32 h-32 md:w-36 md:h-36 border-2 border-blue-200 rounded-full flex flex-col items-center justify-center relative p-3">
                    <span className="step-number absolute -top-3 bg-blue-400 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">
                      3
                    </span>
                    <div className="step-heading text-sm font-bold leading-tight">
                      Hydrate &<br />
                      Glow
                    </div>
                    <div className="step-subtext text-xs text-gray-600 mt-1 leading-tight">
                      Deep nourish
                      <br />
                      and protect
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Our Technology Section */}
            <div className="tech-container bg-gray-50 rounded-xl p-8 md:p-10">
              <h3 className="tech-title text-2xl font-bold mb-10">
                Our Technology
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
                <div className="tech-item">
                  <div className="tech-img-placeholder w-24 h-36 mx-auto mb-5 flex items-center justify-center text-gray-600 text-xs rounded">
                    {/* Candela */}
                    <Image
                      src={Tech1}
                      alt="Candela GentleMax Pro"
                      className="w-full h-[150px] object-contain"
                    />
                  </div>
                  <div className="tech-name text-sm font-bold leading-tight">
                    Candela
                    <br />
                    GentleMax Pro
                  </div>
                </div>

                <div className="tech-item">
                  <div className="tech-img-placeholder w-24 h-36 mx-auto mb-5 flex items-center justify-center text-gray-600 text-xs rounded">
                    {/* RF Microneedle */}
                    <Image
                      src={Tech2}
                      alt="Candela GentleMax Pro"
                      className="w-full h-[150px] object-contain"
                    />
                  </div>
                  <div className="tech-name text-sm font-bold leading-tight">
                    Fractional RF
                    <br />
                    Microneedling
                  </div>
                </div>

                <div className="tech-item">
                  <div className="tech-img-placeholder w-24 h-36 mx-auto mb-5 flex items-center justify-center text-gray-600 text-xs rounded">
                    {/* Hydrafacial */}
                    <Image
                      src={Tech3}
                      alt="Candela GentleMax Pro"
                      className="w-full h-[150px] object-contain"
                    />
                  </div>
                  <div className="tech-name text-sm font-bold leading-tight">
                    Smart AI
                    <br />
                    Hydrafacial
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
