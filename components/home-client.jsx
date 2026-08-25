"use client";
import { BookingStrip } from "@/components/booking-strip";
import { BlogSection } from "@/components/blog-section";
import { AestheticsHighlight } from "@/components/aesthetics-highlight";
import Link from "next/link";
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
  ChevronRight,
} from "lucide-react";
import { HeroSection } from "@/components/hero-section";
import { TestimonialSection } from "@/components/testimonial-section";
import { useEffect } from "react";

export default function HomeClient({ departmentsData, BlogsData }) {
  async function getUniteemrToken() {
    try {
      const res = await fetch(
        "https://itelvvaretjpaveepvxd.supabase.co/functions/v1/unite-token",
        {
          method: "GET",
          headers: {
            Authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml0ZWx2dmFyZXRqcGF2ZWVwdnhkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzEzMTIxNTQsImV4cCI6MjA4Njg4ODE1NH0.xkxnatXJr6OhH1HeR1tOeXxlLPRu_-GJIq_bRtenVro`,
            "Content-Type": "application/json",
          },
        }
      );

      if (!res.ok) throw new Error("Token fetch failed");

      const data = await res.json();
      localStorage.setItem("access_token", data.access_token);

      return data.access_token;
    } catch (error) {
      console.error("Token fetch error:", error);
    }
  }

  useEffect(() => {
    getUniteemrToken();
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection />

      {/* Quick Appointment Section */}
      <BookingStrip />

      {/* Featured Departments */}
      <section className="w-full pt-10 pb-12 md:pt-12 md:pb-16 bg-gradient-to-b from-brand-blue/10 to-brand-blue/5">
        <div className="container !py-0 px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="inline-block rounded-full bg-brand-blue/20 px-3 py-1 text-sm text-brand-blue font-medium mb-2">
              Clinical Specialities
            </div>
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Our Departments
              </h2>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                Specialized care across multiple medical disciplines with
                cutting-edge technology
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 mt-8">
            {departmentsData?.slice(-3)?.map((items, index) => {
              return (
                <div
                  key={index}
                  className="relative overflow-hidden rounded-lg shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                >
                  <div className="absolute inset-0 bg-white transition-opacity z-10"></div>
                  <div className="absolute top-0 right-0 p-4">
                    <div className="rounded-full bg-white p-3 shadow-md">
                      <Users className="h-8 w-8 text-brand-red" />
                    </div>
                  </div>
                  <div className="bg-white p-6 relative z-20">
                    <h3 className="text-xl font-bold mb-2 group-hover:text-white transition-colors">
                      {items?.name}
                    </h3>
                    <p className="text-muted-foreground group-hover:text-white transition-colors">
                      {items?.short_desc?.length > 175
                        ? `${items.short_desc.slice(0, 175)}...`
                        : items.short_desc}
                    </p>
                    <div className="mt-6 pt-4 border-t border-gray-100 group-hover:border-white/20 transition-colors">
                      <Link
                        href={`/departments/${items?.name}`}
                        className="inline-flex items-center text-brand-blue font-medium group-hover:text-white transition-colors"
                      >
                        Learn More <ChevronRight className="ml-1 h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="flex justify-center mt-8">
            <Link href="/departments">
              <Button
                variant="outline"
                className="border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white transition-colors"
              >
                View All Departments
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Smart Aesthetics */}
      <AestheticsHighlight />

      {/* Why Choose Us */}
      <section className="w-full py-12 md:py-16">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Why Choose <span className="text-blue-600">Smart</span>{" "}
                <span className="text-red-600">Care</span> Polyclinic
              </h2>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                We're committed to providing exceptional healthcare services
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-6 mt-8 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardContent className="flex flex-col items-center p-6 text-center space-y-4">
                <Award className="h-12 w-12 text-primary" />
                <h3 className="text-xl font-bold">AI in Care</h3>
                <p className="text-muted-foreground">
                  Clinically proven AI-driven tools for faster, more accurate
                  diagnoses and outcomes that patients trust.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex flex-col items-center p-6 text-center space-y-4">
                <Users className="h-12 w-12 text-primary" />
                <h3 className="text-xl font-bold">Expert Team</h3>
                <p className="text-muted-foreground">
                  Our doctors work hand-in-hand with advanced digital platforms,
                  ensuring you receive the highest standard of care, guided by
                  both experience and innovation.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex flex-col items-center p-6 text-center space-y-4">
                <Clock className="h-12 w-12 text-primary" />
                <h3 className="text-xl font-bold">Smart and Timely Services</h3>
                <p className="text-muted-foreground">
                  Smart appointment scheduling and virtual triage minimize
                  waiting times and get you to the right care — fast.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex flex-col items-center p-6 text-center space-y-4">
                <HeartPulse className="h-12 w-12 text-primary" />
                <h3 className="text-xl font-bold">
                  Tech-Enabled and Patience Centered
                </h3>
                <p className="text-muted-foreground">
                  We use intelligent health systems to bring care to you,
                  tailored to your needs and lifestyle.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <BlogSection blogs={BlogsData} />

      <TestimonialSection />

      {/* Contact Information */}
      <section className="w-full py-12 md:py-16 bg-primary/5">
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
                  <p>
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
            {/* The map was pinned to 550x450 inside a padded card, so it sat
                12px wider than the card and poked out of the border. It is now
                fluid: the card sets the width, the frame fills it. */}
            <div className="overflow-hidden rounded-lg border bg-background p-4 sm:p-6">
              <iframe
                title="Map showing Smart Care Polyclinic, 29 Doha Centre, Al Maktoum Rd, Deira, Dubai"
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d5947.885862736922!2d55.3163129!3d25.2639858!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f5da20409526b%3A0xffac4622fa6c8534!2sSmart%20Care%20Polyclinic!5e1!3m2!1sen!2s!4v1768546317551!5m2!1sen!2s"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-[280px] w-full rounded-lg border-0 sm:h-[360px] lg:h-[420px]"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
