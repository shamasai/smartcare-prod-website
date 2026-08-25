import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Award,
  Users,
  HeartPulse,
  CheckCircle2,
  Building,
  Globe,
  History,
} from "lucide-react";
import about_hero from "../../public/Banners/Smart-Care-About.jpg";
import aboutSideImage from "../../public/Banners/aboutUs.jpg";
import { PageBanner } from "@/components/page-banner";
import { SITE_URL, SITE_NAME, OG_IMAGE } from "@/lib/site";

export const metadata = {
  // The root layout appends "| Smart Care Polyclinic Dubai" — repeating it here
  // produced the site name twice in the tab and in search results.
  title: "About Us",
  description:
    "Learn about Smart Care Polyclinic Dubai, our mission, values, and commitment to providing exceptional healthcare services in Dubai.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: `About Us | ${SITE_NAME}`,
    description:
      "Learn about Smart Care Polyclinic Dubai, our mission, values, and commitment to providing exceptional healthcare services in Dubai.",
    url: `${SITE_URL}/about`,
    type: "website",
    images: OG_IMAGE,
  },
};

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <PageBanner src={about_hero} alt="Smart Care Polyclinic" />

      <section className="w-full pt-10 pb-12 md:pt-12 md:pb-16">
        <div className="container !py-0 px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
            <div className="space-y-4">
              <div className="inline-block rounded-lg bg-brand-blue px-3 py-1 text-sm text-white">
                Our Story
              </div>
              <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                About Smart Care Polyclinic — Smart Healthcare in Dubai
              </h1>
              <p className="text-muted-foreground md:text-xl">
                Smart Care Polyclinic is a new-generation medical center in
                Dubai that combines clinical excellence with the power of
                Artificial Intelligence to transform the healthcare experience.
                We use intelligent technology to deliver faster, more accurate,
                and more connected care—increasing quality and
                innovation in the UAE.
              </p>
              <p className="text-muted-foreground md:text-xl">
                Smart Care Polyclinic is driven by innovation, guided by compassion, and
                committed to ethical, transparent, and high-impact medical care.
                We are proud to serve the UAE’s vibrant community with a model
                of healthcare that’s smarter, kinder, and more effective.
              </p>
            </div>
            <div className="relative h-[400px] overflow-hidden rounded-lg">
              <Image
                src={aboutSideImage || "/placeholder.svg?height=400&width=600"}
                alt="Smart Care Polyclinic Building"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 lg:py-32 bg-muted/50">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-10">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Our Mission & Values
              </h2>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                Guided by our commitment to excellence and compassionate care
              </p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center space-x-2">
                  <div className="p-2 rounded-full bg-brand-blue/10">
                    <HeartPulse className="h-6 w-6 text-brand-blue" />
                  </div>
                  <h3 className="text-xl font-bold">Our Mission</h3>
                </div>
                <p className="text-muted-foreground">
                  To deliver clinical excellence through a smart,
                  multi-specialty polyclinic that blends AI-driven diagnostics,
                  personalised care, and evidence-based care, ensuring faster,
                  more accurate, and compassionate healthcare for the UAE
                  community.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center space-x-2">
                  <div className="p-2 rounded-full bg-brand-blue/10">
                    <Award className="h-6 w-6 text-brand-blue" />
                  </div>
                  <h3 className="text-xl font-bold">Our Vision</h3>
                </div>
                <p className="text-muted-foreground">
                  To lead the future of healthcare in the UAE through a network
                  of smart, patient-first clinics, uniting advanced technology
                  such as AI and compassionate care to enhance health,
                  longevity, and quality of life.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center space-x-2">
                  <div className="p-2 rounded-full bg-brand-blue/10">
                    <Users className="h-6 w-6 text-brand-blue" />
                  </div>
                  <h3 className="text-xl font-bold">Our Values</h3>
                </div>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-5 w-5 text-brand-blue mt-0.5" />
                    <span>
                      S – Service Excellence – Delivering outstanding care in
                      every patient interaction
                    </span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-5 w-5 text-brand-blue mt-0.5" />
                    <span>
                      M – Modern Innovation – Using AI and technology for
                      smarter healthcare
                    </span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-5 w-5 text-brand-blue mt-0.5" />
                    <span>
                      A – Accountability – Acting with integrity and
                      transparency
                    </span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-5 w-5 text-brand-blue mt-0.5" />
                    <span>
                      R – Respect & Compassion – Caring for every person with
                      empathy
                    </span>
                  </li>

                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-5 w-5 text-brand-blue mt-0.5" />
                    <span>
                      T – Trust – Building lasting confidence through consistent
                      quality
                    </span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-10">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Our Achievements
              </h2>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                Recognized for excellence in healthcare services
              </p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardContent className="p-6 text-center space-y-4">
                <div className="flex justify-center">
                  <Award className="h-12 w-12 text-brand-red" />
                </div>
                <h3 className="text-xl font-bold">
                  Patient-Centric Excellence
                </h3>
                <p className="text-muted-foreground">
                  Consistently high satisfaction ratings through compassionate,
                  personalised care.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center space-y-4">
                <div className="flex justify-center">
                  <Users className="h-12 w-12 text-brand-red" />
                </div>
                <h3 className="text-xl font-bold">AI-Powered Healthcare</h3>
                <p className="text-muted-foreground">
                  AI-Powered Healthcare: Harnessing Artificial Intelligence for
                  operational efficiency, faster consultation, diagnistics,
                  personalised treatment, and improved outcomes.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center space-y-4">
                <div className="flex justify-center">
                  <Building className="h-12 w-12 text-brand-red" />
                </div>
                <h3 className="text-xl font-bold">State-of-the-Art</h3>
                <p className="text-muted-foreground">
                  Modern facilities with the latest medical technology
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center space-y-4">
                <div className="flex justify-center">
                  <Globe className="h-12 w-12 text-brand-red" />
                </div>
                <h3 className="text-xl font-bold">International Team</h3>
                <p className="text-muted-foreground">
                  Doctors trained at prestigious institutions worldwide
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 lg:py-32 bg-primary/5 hidden">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
            <div className="space-y-4">
              <div className="inline-block rounded-lg bg-brand-red px-3 py-1 text-sm text-white">
                Our History
              </div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
                A Decade of Excellence
              </h2>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="p-2 rounded-full bg-brand-blue text-white">
                    <History className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">2010</h3>
                    <p className="text-muted-foreground">
                      Smart Care Polyclinic was established with just 5 doctors
                      and 2 departments
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="p-2 rounded-full bg-brand-blue text-white">
                    <History className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">2015</h3>
                    <p className="text-muted-foreground">
                      Expanded to a larger facility with 10 departments and
                      advanced diagnostic equipment
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="p-2 rounded-full bg-brand-blue text-white">
                    <History className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">2018</h3>
                    <p className="text-muted-foreground">
                      Received JCI accreditation and launched our digital
                      appointment system
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="p-2 rounded-full bg-brand-blue text-white">
                    <History className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">2023</h3>
                    <p className="text-muted-foreground">
                      Opened our second branch in Dubai and introduced
                      telemedicine services
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative h-[400px] overflow-hidden rounded-lg">
              <Image
                src="/placeholder.svg?height=400&width=600"
                alt="Smart Care Polyclinic Timeline"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 lg:py-32 bg-brand-blue">
        <div className="container px-4 md:px-6 text-center">
          <h2 className="text-3xl font-bold tracking-tighter text-white sm:text-4xl md:text-5xl mb-6">
            Experience the Smart Care Difference
          </h2>
          <p className="mx-auto max-w-[700px] text-white/80 md:text-xl mb-8">
            Join thousands of satisfied patients who trust us with their
            healthcare needs
          </p>
          <div className="flex flex-col gap-4 sm:flex-row justify-center">
            {/* <Link href="/appointments/book">
              <Button
                size="lg"
                className="bg-white text-brand-blue hover:bg-white/90"
              >
                Book an Appointment
              </Button>
            </Link> */}
            <Link href="/contact">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-brand-blue hover:bg-white/10"
              >
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
