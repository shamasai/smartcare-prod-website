"use client";
import Link from "next/link";
import {
  useState,
  useEffect,
  JSXElementConstructor,
  Key,
  ReactElement,
  ReactNode,
  ReactPortal,
} from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  CalendarDays,
  Clock,
  Phone,
  MapPin,
  Award,
  Users,
  HeartPulse,
  Stethoscope,
  ChevronRight,
} from "lucide-react";
import { HeroSection } from "@/components/hero-section";
import { TestimonialSection } from "@/components/testimonial-section";
import about_hero from "../../../public/Banners/About-Us.jpg";
// import about_hero from "../../../pu"

export default function Service() {
  const [ServiceNewData, setServiceNewData] = useState();
  useEffect(() => {
    const ServiceData = localStorage.getItem("Service_detail");
    const Data = JSON.parse(ServiceData);
    setServiceNewData(Data);
  }, []);
  return (
    <div className="flex flex-col min-h-screen">
      <section className="w-full py-12 md:py-24 lg:py-32 relative min-h-[70vh]">
        {/* Background Image */}
        <Image
          src={about_hero}
          alt="Smartcare Polyclinic Background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/25"></div>
      </section>

      <section className="w-full py-12 md:py-24 lg:py-32 bg-primary/5">
        <div className="container px-4 md:px-6">
          <div>
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <div className="flex justify-center items-center text-center space-x-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                    {ServiceNewData?.des}
                  </h1>
                </div>
                <p className="text-muted-foreground md:text-xl px-10 pt-4 text-start">
                  {ServiceNewData?.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full pb-[60px] pt-[30px] md:pt=[50px] md:pb-[100px] relative overflow-hidden">
        {/* Decorative medical pattern background */}
        {/* <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 left-10 w-24 h-24">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              className="text-brand-blue"
            >
              <path d="M8 2v4m8-4v4M3 10h18M19 4v16a2 2 0 01-2 2H7a2 2 0 01-2-2V4a2 2 0 012-2h10a2 2 0 012 2z" />
            </svg>
          </div>
          <div className="absolute top-20 right-20 w-32 h-32">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              className="text-brand-red"
            >
              <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
            </svg>
          </div>
          <div className="absolute bottom-10 left-1/4 w-28 h-28">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              className="text-brand-blue"
            >
              <path d="M12 2a3 3 0 0 0-3 3v1H6a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h3v1a3 3 0 0 0 6 0v-1h3a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-3V5a3 3 0 0 0-3-3z" />
            </svg>
          </div>
          <div className="absolute bottom-20 right-1/3 w-20 h-20">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              className="text-brand-red"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M12 8v8M8 12h8" />
            </svg>
          </div>
          <div className="absolute top-1/3 left-1/3 w-36 h-36">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              className="text-brand-blue"
            >
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
            </svg>
          </div>
        </div> */}

        {/* Curved shapes for visual interest */}
        {/* <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-brand-blue/10 to-transparent"></div>
        <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-brand-blue/10 to-transparent"></div>
        <div className="absolute left-0 w-40 inset-y-0 bg-gradient-to-r from-brand-red/5 to-transparent"></div>
        <div className="absolute right-0 w-40 inset-y-0 bg-gradient-to-l from-brand-red/5 to-transparent"></div> */}

        <div className="container px-4 md:px-6 relative z-10">
          <div className="flex flex-col items-center space-y-4 text-center">
            <div className="inline-block rounded-full bg-brand-blue/20 px-3 py-1 text-sm text-brand-blue font-medium mb-2">
              Quick Appointment
            </div>
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Book Your Appointment
              </h2>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                Schedule a visit with our specialists in just a few clicks
              </p>
            </div>
            <div className="w-full max-w-md space-y-4 mt-4">
              <div className="p-6 rounded-xl bg-white shadow-lg border border-brand-blue/20 backdrop-blur-sm">
                {/* <div className="grid grid-cols-1 gap-4">
                  <Link
                    href="/appointments/book"
                    aria-label="Book an appointment now"
                    className="w-full"
                  >
                    <Button
                      className="w-full bg-brand-blue hover:bg-brand-blue/90 text-white"
                      size="lg"
                    >
                      Book Now
                    </Button>
                  </Link>
                  <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-4 w-4 text-brand-blue"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                    <span>Most appointments available within 24-48 hours</span>
                  </div>
                </div> */}
              </div>
            </div>
          </div>
        </div>
      </section>

      <TestimonialSection />

      {/* Contact Information */}
      <section className="w-full py-[60px] md:py-[100px] bg-primary/5">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl">
                Contact Us
              </h2>
              <p className="text-muted-foreground">
                We're here to help. Reach out to us with any questions or to
                schedule an appointment.
              </p>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Phone className="h-5 w-5 text-primary" />
                  <span>+971 (0) 4379 3562</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  <span>
                    29 Doha Centre, Al Maktoum Rd, Deira, Dubai, <br /> United
                    Arab Emirates
                  </span>
                </div>
                <div className="flex space-x-2">
                  <CalendarDays className="h-5 w-5 text-primary" />
                  {/* <span>Mon-Thur: 8am-10pm, Fri:1pm-9pm, Sat: 8am-10pm, Sun: 12pm-8pm</span> */}
                  <p className="text-muted-foreground text-[#020817]">
                    Monday - Thursday: 8:00 AM - 10:00 PM
                    <br />
                    Friday: 1:00 PM - 9:00 PM
                    <br />
                    Saturday: 8:00 AM - 10:00 PM
                    <br />
                    Sunday: 12:00 PM - 8:00 PM
                  </p>
                </div>
              </div>
            </div>
            <div className="rounded-lg border bg-background p-6">
              <div className="aspect-video overflow-hidden rounded-lg">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2973.93838182427!2d55.313813974379315!3d25.26417152898661!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f5ccc8fe40eb3%3A0x611410df2bbf455c!2sDoha%20Centre!5e1!3m2!1sen!2s!4v1743667870898!5m2!1sen!2s"
                  width="600"
                  height="450"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
