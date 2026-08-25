import mnRF from "../../../public/mnRF.jpg";
import Tech1 from "../../../public/tech_1.png";
import Tech2 from "../../../public/tech_2.png";
import Tech3 from "../../../public/tech_3.png";

import Image from "next/image";
import Link from "next/link";
import {
  Baby,
  ChevronsUp,
  Feather,
  Grip,
  Minimize2,
  Sparkles,
} from "lucide-react";

import { SITE_URL, SITE_NAME, OG_IMAGE } from "@/lib/site";

export const metadata = {
  title: "Microneedling RF",
  description:
    "RF microneedling at Smart Care Polyclinic, Deira Dubai — radiofrequency energy for acne scarring, pores, texture and skin firmness.",
  alternates: { canonical: "/AIMachines/mnRF" },
  openGraph: {
    title: `Microneedling RF | ${SITE_NAME}`,
    description:
      "RF microneedling at Smart Care Polyclinic, Deira Dubai — radiofrequency energy for acne scarring, pores, texture and skin firmness.",
    url: `${SITE_URL}/AIMachines/mnRF`,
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
              Fractional RF Microneedling
            </h1>
            <p className="hero-desc text-lg text-gray-600 leading-relaxed">
              Revitalize your complexion with the advanced
              <strong>Micro Derma Pro</strong> system. This dual-action therapy
              combines the precision of microneedling with deep-penetrating
              radiofrequency energy. By stimulating natural collagen production
              at the source, it delivers a non-surgical face-lifting effect,
              smoothes deep wrinkles, and significantly improves skin texture
              for a tighter, more youthful appearance.
            </p>
          </div>

          <div className="w-full lg:w-1/2">
            <div className="main-machine-placeholder h-80 md:h-96 lg:h-[400px] flex items-center justify-center text-gray-400 font-semibold text-xl rounded-xl">
              {/* Micro Derma Pro Machine */}
              <Image
                src={mnRF}
                alt="Micro Derma Pro Machine"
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
            {/* These were Font Awesome <i> tags, but Font Awesome is not
                loaded anywhere on the site — every icon rendered as an empty
                40px gap. They are lucide icons now, the same set used
                everywhere else. */}
            <ul className="benefits-list">
              <li>
                <ChevronsUp aria-hidden="true" /> Face Lifting
              </li>
              <li>
                <Minimize2 aria-hidden="true" /> Skin Tightening
              </li>
              <li>
                <Feather aria-hidden="true" /> Wrinkle Reduction
              </li>
              <li>
                <Grip aria-hidden="true" /> Pore Reduction
              </li>
              <li>
                <Sparkles aria-hidden="true" /> Acne Scars &amp; Scars
              </li>
              <li>
                <Baby aria-hidden="true" /> Stretch Marks
              </li>
            </ul>
            {/* Was a <button> with no handler — it did nothing when clicked. */}
            <Link
              href="/appointments/book?treatment=RF%20Microneedling"
              className="btn-book bg-[#d98e73] hover:bg-[#c07a60]"
            >
              Book Your RF Session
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
                  <div className="step-circle mx-auto w-32 h-32 md:w-36 md:h-36 border-2 border-[#d98e73] rounded-full flex flex-col items-center justify-center relative p-3">
                    <span className="step-number absolute -top-3 bg-[#d98e73] text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">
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
                  <div className="step-circle mx-auto w-32 h-32 md:w-36 md:h-36 border-2 border-[#d98e73] rounded-full flex flex-col items-center justify-center relative p-3">
                    <span className="step-number absolute -top-3 bg-[#d98e73] text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">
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
                  <div className="step-circle mx-auto w-32 h-32 md:w-36 md:h-36 border-2 border-[#d98e73] rounded-full flex flex-col items-center justify-center relative p-3">
                    <span className="step-number absolute -top-3 bg-[#d98e73] text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">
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
                  <div className="tech-img-placeholder w-24 h-36  mx-auto mb-5 flex items-center justify-center text-gray-600 text-xs rounded">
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
