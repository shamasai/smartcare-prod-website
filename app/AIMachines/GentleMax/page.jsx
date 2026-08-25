import Candle from "../../../public/candle.jpg";
import Tech1 from "../../../public/tech_1.png";
import Tech2 from "../../../public/tech_2.png";
import Tech3 from "../../../public/tech_3.png";

import Image from "next/image";
import Link from "next/link";
import {
  BadgeCheck,
  Hand,
  HeartPulse,
  Snowflake,
  Users,
  Wand2,
} from "lucide-react";

import { SITE_URL, SITE_NAME, OG_IMAGE } from "@/lib/site";

export const metadata = {
  title: "Laser Hair Removal by Candela",
  description:
    "Candela GentleMax laser hair removal at Smart Care Polyclinic, Deira Dubai. Medical-grade laser, settings matched to your skin tone.",
  alternates: { canonical: "/AIMachines/GentleMax" },
  openGraph: {
    title: `Laser Hair Removal by Candela | ${SITE_NAME}`,
    description:
      "Candela GentleMax laser hair removal at Smart Care Polyclinic, Deira Dubai. Medical-grade laser, settings matched to your skin tone.",
    url: `${SITE_URL}/AIMachines/GentleMax`,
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
              Candela GentleMax Pro
            </h1>
            <p className="hero-desc text-lg text-gray-600 leading-relaxed">
              Discover the gold standard in laser technology. We proudly use the
              <strong>state-of-the-art 2025 latest model</strong>, sourced
              directly from the original distributor to guarantee authenticity
              and safety. This dual-wavelength system combines power and speed
              to deliver permanent hair reduction and skin treatments for all
              skin types with unmatched comfort and precision.
            </p>
          </div>

          <div className="w-full lg:w-1/2">
            <div className="main-machine-placeholder h-80 md:h-96 lg:h-[400px] flex items-center justify-center text-gray-400 font-semibold text-xl rounded-xl">
              {/* Candela GentleMax Pro (2025) */}
              <Image
                src={Candle}
                alt="Candela GentleMax Pro Machine"
                // fill
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap -mx-4 lg:-mx-6">
          {/* Left Sidebar - Key Benefits */}
          <div className="w-full lg:w-1/3 lg:pr-10 xl:pr-12 mb-10 lg:mb-0 benefits-section">
            <h3 className="text-2xl font-bold mb-6">Key Benefits</h3>
            {/* Font Awesome is not loaded on this site, so the original <i>
                icons rendered as empty gaps. lucide icons instead. */}
            <ul className="benefits-list">
              <li>
                <Wand2 aria-hidden="true" /> Permanent Hair Reduction
              </li>
              <li>
                <Hand aria-hidden="true" /> Pigmentation Removal
              </li>
              <li>
                <HeartPulse aria-hidden="true" /> Spider Vein Therapy
              </li>
              <li>
                <BadgeCheck aria-hidden="true" /> Authentic 2025 Technology
              </li>
              <li>
                <Snowflake aria-hidden="true" /> DCD™ Cooling for Comfort
              </li>
              <li>
                <Users aria-hidden="true" /> Safe for All Skin Types
              </li>
            </ul>
            {/* Was a <button> with no handler — it did nothing when clicked. */}
            <Link
              href="/appointments/book?treatment=Laser%20Hair%20Removal"
              className="btn-book bg-[#7b4ea3] hover:bg-[#643b87]"
            >
              Book Your Laser Hair Removal Appointment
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
                  <div className="step-circle mx-auto w-32 h-32 md:w-36 md:h-36 border-2 border-[#7b4ea3] rounded-full flex flex-col items-center justify-center relative p-3">
                    <span className="step-number absolute -top-3 bg-[#7b4ea3] text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">
                      1
                    </span>
                    <div className="step-heading text-sm font-bold leading-tight">
                      Precision
                      <br />
                      Entry
                    </div>
                    <div className="step-subtext text-xs text-gray-600 mt-1 leading-tight">
                      Microneedles
                      <br />
                      create channels
                    </div>
                  </div>
                </div>

                <div>
                  <div className="step-circle mx-auto w-32 h-32 md:w-36 md:h-36 border-2 border-[#7b4ea3] rounded-full flex flex-col items-center justify-center relative p-3">
                    <span className="step-number absolute -top-3 bg-[#7b4ea3] text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">
                      2
                    </span>
                    <div className="step-heading text-sm font-bold">
                      Thermal
                      <br />
                      Energy
                    </div>
                    <div className="step-subtext text-xs text-gray-600 mt-1 leading-tight">
                      RF heat
                      <br />
                      boosts collagen
                    </div>
                  </div>
                </div>

                <div>
                  <div className="step-circle mx-auto w-32 h-32 md:w-36 md:h-36 border-2 border-[#7b4ea3] rounded-full flex flex-col items-center justify-center relative p-3">
                    <span className="step-number absolute -top-3 bg-[#7b4ea3] text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">
                      3
                    </span>
                    <div className="step-heading text-sm font-bold leading-tight">
                      Tighten &<br />
                      Remodel
                    </div>
                    <div className="step-subtext text-xs text-gray-600 mt-1 leading-tight">
                      Skin heals
                      <br />
                      firmer & smooth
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
