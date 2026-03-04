"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import heroImage1 from "../public/smartCare_hero.jpg";
import supabase from "@/SupabaseConfig";

export function HeroSection() {
  const [CarouselImgData, setCarouselImgData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // const fetchCarouselImages = async () => {
  //   setIsLoading(true);
  //   const { data, error } = await supabase
  //     .from("web_main_carousel")
  //     .order("sort_number", { ascending: true, nullsLast: true })
  //     .select("*")
  //     .order("created_at", { ascending: false });
  //   if (error) {
  //     console.error("Error fetching Members:", error);
  //     setIsLoading(false);
  //     return;
  //   }

  //   setCarouselImgData(data || []);
  //   setIsLoading(false);
  // };

  const fetchCarouselImages = async () => {
    const { data, error } = await supabase
      .from("web_main_carousel")
      .select("*")
      .order("slide_number", { ascending: true, nullsLast: true })
      .order("created_at", { ascending: false });

    if (error) console.error(error);
    else setCarouselImgData(data || []);
  };
  useEffect(() => {
    fetchCarouselImages();
  }, []);

  console.log(CarouselImgData);
  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 2500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    arrows: false,
    appendDots: (dots) => (
      <div className="absolute bottom-8 left-0 right-0 z-20">
        <ul className="flex justify-center space-x-3">{dots}</ul>
      </div>
    ),
    customPaging: () => (
      <button className="h-3 w-3 rounded-full bg-white/70 hover:bg-white focus:bg-white transition-all duration-300" />
    ),
  };
  const slides = [
    {
      src: CarouselImgData[0]?.image_url,
      alt: "Dubai Smartcare Polyclinic 1",
      // title: "Smarter Diagnostics with AI Technology",
      title: (
        <>
          Smarter Diagnostics with <span className="text-red-600">AI </span>{" "}
          <span className="text-blue-600"> Technology</span>
        </>
      ),
      description:
        "We Harness the power of AI for faster and more accurate diagnoses - giving you the care you deserve sooner",
      buttons: [
        {
          text: "Book a Consultation",
          href: "/appointments/book",
          className: "bg-brand-red hover:bg-brand-red/90 text-white",
          ariaLabel: "Book a Consultation services",
        },
        {
          text: "Book a Health Package",
          href: "/packages/2aee0a47-71ad-4d2e-a12f-599f3f59058d",
          variant: "outline",
          className:
            "border-brand-blue text-brand-blue hover:bg-brand-blue/10 hover:text-white",
          ariaLabel: "Book a Health Package",
        },
      ],
    },
    {
      src: CarouselImgData[1]?.image_url,
      alt: "Dubai Smartcare Polyclinic 2",
      // title: "SmartCare Health Checks — Prevention is Smarter than Cure",
      title: (
        <>
          SmartCare Health Checks —{" "}
          <span className="text-blue-600">Prevention</span> is{" "}
          <span className="text-red-600"> Smarter</span> than Cure
        </>
      ),
      description:
        "Starting from just AED 199 — book your health checks designed to detect risks early with AI diagnostics, your health is in smart hands.",
      buttons: [
        {
          text: "Book a Consultation",
          href: "/appointments/book",
          className: "bg-brand-red hover:bg-brand-red/90 text-white",
          ariaLabel: "Book a Consultation services",
        },
        {
          text: "Book a Health Package",
          href: "/packages/2aee0a47-71ad-4d2e-a12f-599f3f59058d",
          variant: "outline",
          className:
            "border-brand-blue text-brand-blue hover:bg-brand-blue/10 hover:text-white",
          ariaLabel: "Book a Health Package",
        },
      ],
    },
    {
      src: CarouselImgData[2]?.image_url,
      alt: "Dubai Smartcare Polyclinic 3",
      // title: "Your Doctor. Your Schedule. Your Choice.",
      title: (
        <>
          Your <span className="text-blue-600">Doctor</span>. Your{" "}
          <span className="text-red-600"> Schedule</span>. Your{" "}
          <span className="text-blue-600">Choice</span>.
        </>
      ),
      description:
        "Enjoy flexible booking at your convenience. Schedule appointments with DHA-licensed doctors — anytime that fits your schedule",
      buttons: [
        {
          text: "Book a Consultation",
          href: "/appointments/book",
          className: "bg-brand-red hover:bg-brand-red/90 text-white",
          ariaLabel: "Book a Consultation services",
        },
        {
          text: "Book a Health Package",
          href: "/packages/2aee0a47-71ad-4d2e-a12f-599f3f59058d",
          variant: "outline",
          className:
            "border-brand-blue text-brand-blue hover:bg-brand-blue/10 hover:text-white",
          ariaLabel: "Book a Health Package",
        },
      ],
    },
    {
      src: heroImage1,
      alt: "Dubai Smartcare Polyclinic 3",
      // title: "Your Health is Our Priority",
      title: (
        <>
          Your <span className="text-blue-600">Health </span> is Our{" "}
          <span className="text-red-600"> Priority</span>
        </>
      ),
      description:
        "Smart Care Polyclinic offers comprehensive healthcare services and packages with cutting edge technology with compassion in the heart of Dubai. ",
      buttons: [
        {
          text: "Book a Consultation",
          href: "/appointments/book",
          className: "bg-brand-red hover:bg-brand-red/90 text-white",
          ariaLabel: "Book a Consultation services",
        },
        {
          text: "Book a Health Package",
          href: "/packages/2aee0a47-71ad-4d2e-a12f-599f3f59058d",
          variant: "outline",
          className:
            "border-brand-blue text-brand-blue hover:bg-brand-blue/10 hover:text-white",
          ariaLabel: "Book a Health Package",
        },
      ],
    },
  ];

  return (
    <section className="relative w-full h-[60vh] md:h-[80vh]">
      <div className="absolute inset-0 z-0">
        <Slider {...sliderSettings}>
          {slides.map((slide, index) => (
            <div key={index} className="relative h-[60vh] md:h-[85vh]">
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                className="object-cover"
                priority={index === 0}
                quality={80}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40 z-10"></div>
              <div className="container relative z-20 px-4 md:px-6 h-full flex items-center">
                <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
                  <div className="flex flex-col justify-center space-y-4">
                    <div className="space-y-2">
                      <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none text-white">
                        {slide.title}
                      </h1>
                      <p className="max-w-[600px] text-gray-200 md:text-xl">
                        {slide.description}
                      </p>
                    </div>
                    <div className="flex flex-col gap-2 md:flex-row">
                      {slide.buttons.map((button, btnIndex) => (
                        <Link key={btnIndex} href={button.href}>
                          <Button
                            size="lg"
                            variant={button.variant || "default"}
                            className={button.className}
                            aria-label={button.ariaLabel}
                          >
                            {button.text}
                          </Button>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
}
