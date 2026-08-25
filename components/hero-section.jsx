"use client";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Clock, Phone, Shield, Star } from "lucide-react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { bookHref, treatmentHref } from "@/lib/aesthetics-data";
import {
  formatAmount,
  formatFee,
  getConsultationFee,
  getTreatmentPricing,
} from "@/lib/pricing";

const AEDIcon = ({ size = 27 }) => (
  <span
    style={{
      fontSize: size * 0.55,
      fontWeight: 700,
      lineHeight: 0.5,
    }}
  >
    AED
  </span>
);

const trustBadges = [
  { icon: Clock, label: "Same Day Available" },
  { icon: Shield, label: "DHA licensed clinic" },
  { icon: AEDIcon, label: "Transparent pricing" },
  { icon: Phone, label: "WhatsApp booking" },
];

/** The two accent colours used to lift key words out of a white headline. */
const BLUE = "text-[#7cc4ec]";
const ROSE = "text-[#ff8a8e]";

const departmentHref = (name) => `/departments/${encodeURIComponent(name)}`;

/**
 * The price shown on a slide, read from lib/pricing.ts so the hero can never
 * advertise a figure the treatment page contradicts.
 */
function fromPrice(slug, label) {
  const pricing = getTreatmentPricing(slug);
  if (!pricing) return null;

  const cheapest = pricing.items.find((item) => item.price === pricing.from);
  return {
    label,
    amount: `AED ${formatAmount(pricing.from)}`,
    was: cheapest?.was ? `AED ${formatAmount(cheapest.was)}` : null,
    note: pricing.unit,
  };
}

function consultPrice(doctorName, label, note) {
  const fee = getConsultationFee(doctorName);
  if (!fee) return null;

  return {
    label,
    amount: formatFee(fee.fee),
    was: fee.originalFee ? `AED ${formatAmount(fee.originalFee)}` : null,
    note,
  };
}

/**
 * The homepage carousel: one slide per service line.
 *
 * Every call to action points at the page for its own subject — an IV slide
 * opens the IV treatment page, a dental slide books the dentist — so a click
 * never lands somewhere the visitor has to navigate again.
 *
 * Artwork is composed with the subject on the right and a dark field on the
 * left, which is where the copy sits on desktop. On phones the crop shifts
 * toward the subject and the copy drops to the bottom over a scrim, so the
 * face is never covered by text.
 */
const slides = [
  {
    src: "/Banners/hero/iv-therapy.jpg",
    alt: "A patient receiving IV therapy in a treatment chair at Smart Care Polyclinic",
    price: fromPrice("iv-revitalife", "IV drips from"),
    eyebrow: "INTRODUCING REVITALIFE IV THERAPY",
    title: (
      <>
        Recharge. <span className={BLUE}>Rehydrate.</span>{" "}
        <span className={ROSE}>Revitalise.</span>
      </>
    ),
    description:
      "Personalised IV therapy designed to support hydration, energy and everyday wellbeing — delivered in a comfortable clinical setting.",
    primary: {
      text: "Explore IV Therapy",
      href: treatmentHref("iv-revitalife"),
      ariaLabel: "Explore IV therapy treatments and pricing",
    },
    secondary: {
      text: "Book a Consultation",
      href: bookHref("IV Revitalife"),
      ariaLabel: "Book an IV therapy consultation",
    },
  },
  {
    src: "/Banners/hero/internal-medicine.jpg",
    alt: "Specialist internal medicine doctor at Smart Care Polyclinic",
    price: consultPrice("Dr. Mehak Muhammad Hanif", "Specialist consultation"),
    eyebrow: "SPECIALIST INTERNAL MEDICINE",
    title: (
      <>
        Sugar. BP. Weight. Get Them{" "}
        <span className={BLUE}>Under Control.</span>
      </>
    ),
    description:
      "Specialist care for diabetes, high blood pressure, weight concerns, gastric issues and long-term health conditions.",
    primary: {
      text: "Book Dr Mehak",
      // Resolved by name in the booking page, so it survives an EMR id change.
      href: "/appointments/book?doctor=Dr.%20Mehak%20Muhammad%20Hanif",
      ariaLabel: "Book an appointment with Dr Mehak Muhammad Hanif",
    },
    secondary: {
      text: "Explore Internal Medicine",
      href: departmentHref("Internal Medicine"),
      ariaLabel: "Explore the internal medicine department",
    },
  },
  {
    src: "/Banners/hero/womens-health.jpg",
    alt: "The women's health specialists at Smart Care Polyclinic",
    price: consultPrice(
      "Dr. Rasheeda J. Bhavnagarwala",
      "Consultation",
      "includes a free ultrasound",
    ),
    eyebrow: "SPECIALIST WOMEN'S HEALTH",
    title: (
      <>
        Care For <span className={BLUE}>Every Stage</span> of{" "}
        <span className={ROSE}>Womanhood.</span>
      </>
    ),
    description:
      "From periods and PCOS to fertility, pregnancy and menopause — experienced specialist care from Dr Dipa and Dr Rasheeda.",
    primary: {
      text: "Book a Consultation",
      href: "/appointments/book?doctor=Dr.%20Rasheeda%20J.%20Bhavnagarwala",
      ariaLabel: "Book a women's health consultation",
    },
    secondary: {
      text: "Explore Women's Health",
      href: departmentHref("Obstetrics and Gynaecology"),
      ariaLabel: "Explore the obstetrics and gynaecology department",
    },
  },
  {
    src: "/Banners/hero/dental.jpg",
    alt: "The dentist at Smart Care Polyclinic in the dental surgery",
    price: consultPrice("Dr. Rabiya Zafar", "Dental consultation", "assessment and plan"),
    eyebrow: "ADVANCED DENTAL CARE",
    title: (
      <>
        A <span className={BLUE}>Healthier Smile</span> Starts Here.
      </>
    ),
    description:
      "From routine cleaning and preventive care to aesthetic dentistry and smile treatments — personalised care with Dr Rabiya.",
    primary: {
      text: "Book a Dentist",
      href: "/appointments/book?doctor=Dr.%20Rabiya%20Zafar",
      ariaLabel: "Book an appointment with the dentist",
    },
    secondary: {
      text: "Explore Dental Care",
      href: departmentHref("Dentistry"),
      ariaLabel: "Explore the dentistry department",
    },
  },
  {
    src: "/Banners/hero/aesthetics-laser.jpg",
    alt: "A patient beside a medical-grade laser device at Smart Care Polyclinic",
    price: fromPrice("laser-hair-removal", "Laser from"),
    eyebrow: "ADVANCED AESTHETICS · MEDICAL-GRADE LASER",
    title: (
      <>
        <span className={BLUE}>Smooth Skin.</span>{" "}
        <span className={ROSE}>Smarter</span> Aesthetic Care.
      </>
    ),
    description:
      "Advanced laser hair removal and aesthetic treatments designed for confident, natural-looking results.",
    primary: {
      text: "Explore Treatments",
      href: "/aesthetics",
      ariaLabel: "Explore Smart Aesthetics treatments",
    },
    secondary: {
      text: "Book a Consultation",
      href: bookHref(),
      ariaLabel: "Book an aesthetics consultation",
    },
  },
];

export function HeroSection() {
  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 6000,
    pauseOnHover: true,
    arrows: false,
    // react-slick overwrites appendDots' className with `dotsClass`, so the
    // positioning has to live there. Dropping the default "slick-dots" class
    // also drops slick-theme's `bottom: -25px`, which the rounded stage would
    // clip. The dots sit on the same baseline as the rating card so the
    // trust-badge row, which overlaps the hero's bottom 36px, cannot cover them.
    dotsClass:
      "absolute bottom-6 left-6 z-20 m-0 flex list-none items-center gap-2.5 p-0 md:bottom-16 md:left-12 [&_.slick-active>button]:bg-white",
    appendDots: (dots) => <ul>{dots}</ul>,
    customPaging: () => (
      <button
        aria-label="Go to slide"
        className="h-2.5 w-2.5 rounded-full bg-white/50 transition-colors duration-300 hover:bg-white focus:bg-white"
      />
    ),
  };

  return (
    <section className="w-full bg-white pt-5 md:pt-6">
      {/* globals.css gives every .container 40px of vertical padding; the hero
          sets its own rhythm, so that is cancelled here. */}
      <div className="container !py-0 px-4 md:px-6">
        {/* The page's one and only h1. The carousel cannot carry it — its
            headline changes every six seconds and slick duplicates slides. */}
        <h1 className="sr-only">
          Smart Care Polyclinic — DHA-licensed doctors, dentistry, gynaecology
          and aesthetics in Deira, Dubai
        </h1>
        {/* The navy ground shows through before the artwork paints, so the
            stage never flashes white. */}
        <div className="relative h-[520px] overflow-hidden rounded-[20px] bg-[#0a1622] md:h-[460px]">
          <Slider {...sliderSettings}>
            {slides.map((slide, index) => (
              <div key={slide.src} className="relative h-[520px] md:h-[460px]">
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  sizes="(max-width: 1400px) 100vw, 1400px"
                  // The artwork is pre-composed at the stage's own 2.5:1 ratio
                  // (see public/Banners/hero), so at full desktop width nothing
                  // is cropped — no head is cut. Narrower viewports crop the
                  // sides, so the window leans right, where the subject is.
                  className="object-cover object-right xl:object-center"
                  priority={index === 0}
                  quality={80}
                />

                {/* Phones: copy sits at the bottom, so the scrim rises. */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a1622] via-[#0a1622]/85 to-[#0a1622]/20 md:hidden" />
                {/* Desktop: copy sits left, so the scrim runs across. */}
                <div className="absolute inset-0 hidden bg-[linear-gradient(100deg,rgba(10,22,34,0.92)_0%,rgba(10,22,34,0.6)_52%,rgba(10,22,34,0.08)_100%)] md:block" />

                <div className="relative z-10 flex h-full max-w-[640px] flex-col justify-end gap-3 px-6 pb-20 md:justify-center md:gap-4 md:px-12 md:pb-11">
                  {/* Solid white chip so the label can be brand red at full
                      strength — 4.8:1, which the same red cannot reach
                      against the scrim. */}
                  {/* Montserrat, not the body Poppins: Poppins only ships up
                      to 700 here, so 800 would be a synthesised fake bold. */}
                  <div className="self-start rounded-full bg-white px-3.5 py-[5px] font-montserrat text-[11px] font-extrabold tracking-[0.08em] text-brand-red md:text-[12.5px]">
                    {slide.eyebrow}
                  </div>
                  {/* h2, not h1: react-slick clones slides for the infinite
                      loop, so an h1 here shipped eleven of them. The page's
                      single h1 sits below. */}
                  <h2 className="text-[27px] font-extrabold leading-[1.1] tracking-[-0.03em] text-white sm:text-[32px] md:text-[42px]">
                    {slide.title}
                  </h2>
                  <p className="max-w-[540px] text-[14.5px] leading-[1.6] text-[#d7e3ee] md:text-base">
                    {slide.description}
                  </p>
                  {slide.price && (
                    <p className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                      <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#9fc4dd] md:text-[12px]">
                        {slide.price.label}
                      </span>
                      <span className="font-montserrat text-[22px] font-extrabold leading-none text-white md:text-[26px]">
                        {slide.price.amount}
                      </span>
                      {slide.price.was && (
                        <span
                          className="text-[13px] font-medium text-white/50 line-through"
                          aria-label={`was ${slide.price.was}`}
                        >
                          {slide.price.was}
                        </span>
                      )}
                      {slide.price.note && (
                        <span className="text-[13px] font-medium text-[#d7e3ee]">
                          {slide.price.note}
                        </span>
                      )}
                    </p>
                  )}
                  <div className="mt-1 flex flex-col gap-3 sm:flex-row">
                    <Link href={slide.primary.href} className="sm:w-auto">
                      <Button
                        size="lg"
                        className="w-full bg-brand-red text-white hover:bg-brand-red/90 sm:w-auto"
                        aria-label={slide.primary.ariaLabel}
                      >
                        {slide.primary.text}
                      </Button>
                    </Link>
                    <Link href={slide.secondary.href} className="sm:w-auto">
                      <Button
                        size="lg"
                        variant="outline"
                        className="w-full border-[1.5px] border-white/60 bg-transparent text-white hover:bg-white/15 hover:text-white sm:w-auto"
                        aria-label={slide.secondary.ariaLabel}
                      >
                        {slide.secondary.text}
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </Slider>

          <div className="absolute bottom-5 right-4 z-20 flex items-center gap-2.5 rounded-xl bg-white/95 px-3 py-2 md:bottom-16 md:right-7 md:px-[18px] md:py-3">
            <Star className="h-[18px] w-[18px] shrink-0 fill-[#f5a623] text-[#f5a623]" />
            <div>
              <span className="text-sm font-semibold">4.9 on Google</span>
              <span className="hidden text-[12.5px] text-muted-foreground md:inline">
                {" "}
                · verified reviews
              </span>
            </div>
          </div>
        </div>

        <div className="relative z-20 mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 md:-mt-9 md:mx-6 lg:grid-cols-4">
          {trustBadges.map((badge) => {
            const Icon = badge.icon;
            return (
              <div
                key={badge.label}
                className="flex items-center gap-3 rounded-xl border border-[#e5e9f0] bg-white px-5 py-[18px] shadow-[0_8px_20px_rgba(0,0,0,0.08)]"
              >
                <Icon className="h-[22px] w-[22px] shrink-0 text-brand-blue" />
                <span className="text-sm font-medium">{badge.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
