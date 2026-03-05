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
import { GetDepartments, GetHomePageCarousel } from "../Network/Department";
import { GetDoctors } from "../Network/Doctors";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import blogOne from "../public/smartcare_blog1.jpg";
import ArrowLeft from "../public/ArrowLeft.png";
import supabase from "../SupabaseConfig";
export default function Home() {
  const [doctorsData, setDoctorsData] = useState([]);
  const [departmentsData, setDepartmentsData] = useState();
  const [BlogsData, setBlogsData] = useState();
  const [BannersData, setBannersData] = useState();
  // const fetchDepartments = async () => {
  //   const response = await GetDepartments();
  //   setDepartmentsData(response?.data);
  // };
  const fetchDoctors = async () => {
    const response = await GetDoctors();
    setDoctorsData(response?.data);
  };
  // const fetchBanners = async () => {
  //   const response = await GetHomePageCarousel();
  //   setBannersData(response?.data);
  // };

  const fetchDepartments = async () => {
    const { data, error } = await supabase
      .from("departments")
      .select("*")
      .eq("status", "Active")
      .eq("Coming_soon", false)
      .order("created_at", { ascending: false });

    if (error) console.error(error);
    else setDepartmentsData(data || []);
  };

  const fetchBlogs = async () => {
    const { data, error } = await supabase.from("blogs").select("*");

    if (error) console.error(error);
    else setBlogsData(data || []);
  };
  const fetchBanners = async () => {
    const { data, error } = await supabase
      .from("carousel")
      .select("*")
      .order("slide_number", { ascending: true, nullsLast: true })
      .order("created_at", { ascending: false });

    if (error) console.error(error);
    else setBannersData(data || []);
  };
  useEffect(() => {
    fetchDepartments();
    fetchDoctors();
    fetchBanners();
    fetchBlogs();
  }, []);

  const NewsliderSettings = {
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
  console.log(BannersData);
  console.log("Blogs Data is", BlogsData);

  async function getUniteemrToken() {
    const res = await fetch(
      "https://itelvvaretjpaveepvxd.supabase.co/functions/v1/unite-token",
      {
        method: "GET",
        headers: {
          Authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml0ZWx2dmFyZXRqcGF2ZWVwdnhkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzEzMTIxNTQsImV4cCI6MjA4Njg4ODE1NH0.xkxnatXJr6OhH1HeR1tOeXxlLPRu_-GJIq_bRtenVro`,
          "Content-Type": "application/json",
        },
      },
    );

    if (!res.ok) throw new Error("Token fetch failed");

    const data = await res.json();
    // if (data.status !== "success") throw new Error(data.message);
    console.log(data);
    localStorage.setItem("access_token", data.access_token);

    return data.access_token;
  }

  useEffect(() => {
    getUniteemrToken();
  }, []);
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection />

      {/* Quick Appointment Section */}
      <section className="w-full py-[60px] md:py-[100px] relative overflow-hidden bg-gray-50">
        <div className="container px-4 md:px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Appointment Booking Content */}
            {/* Dummy Image */}
            <div>
              <Slider {...NewsliderSettings} className="w-full">
                {BannersData?.map((items) => {
                  return (
                    <div
                      key={items?.id}
                      className="flex justify-center md:justify-start"
                    >
                      <img
                        src={items?.image_url}
                        alt="Doctor consulting patient"
                        className="w-full rounded-lg shadow-lg object-cover"
                      />
                    </div>
                  );
                })}
              </Slider>
            </div>
            <div className="flex flex-col items-center space-y-4 text-center">
              <div className="inline-block rounded-full bg-brand-blue/20 px-3 py-1 text-sm text-brand-blue font-medium mb-2">
                Quick Appointment
              </div>
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                  Book Your Appointment
                </h2>
                <p className="mx-auto md:mx-0 max-w-[500px] text-muted-foreground md:text-xl">
                  Schedule a visit with our specialists in just a few clicks
                </p>
              </div>
              <div className="w-full max-w-md space-y-4 mt-4">
                <div className="p-6 rounded-xl bg-white shadow-lg border border-brand-blue/20 backdrop-blur-sm">
                  <div className="grid grid-cols-1 gap-4">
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
                    <div className="flex items-center justify-center md:justify-start space-x-2 text-sm text-muted-foreground">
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
                      <span>
                        Most appointments available within 24-48 hours
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Departments */}
      <section className="w-full py-[60px] md:py-[100px] bg-gradient-to-b from-brand-blue/10 to-brand-blue/5">
        <div className="container px-4 md:px-6">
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
                      {/* {items?.shortDes} */}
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

      {/* Featured Doctors */}
      {/* <section className="w-full pb-[60px] md:pb-[100px] bg-muted/50">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Meet Our Specialists
              </h2>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                Experienced professionals dedicated to your health and
                well-being
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-6 mt-8 md:grid-cols-2 lg:grid-cols-3">
            {doctorsData?.slice(0, 3)?.map((doctor, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-lg shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1 bg-white"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-brand-blue/80 to-brand-blue opacity-0 group-hover:opacity-100 transition-opacity z-10"></div>

                <div className="relative h-[250px] w-full overflow-hidden">
                  <Image
                    src={doctor.image || "/placeholder.svg"}
                    alt={doctor.name}
                    fill
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                </div>

                <div className="absolute top-4 left-4 z-20">
                  <div className="bg-brand-red text-white text-xs font-bold px-3 py-1 rounded-full">
                    {doctor?.department?.name}
                  </div>
                </div>

                <div className="absolute top-4 right-4 z-20">
                  <div className="bg-white text-brand-blue text-xs font-bold px-3 py-1 rounded-full shadow-md">
                    {doctor?.experience}
                  </div>
                </div>

                <div className="p-6 relative z-20">
                  <h3 className="text-xl font-bold mb-1 group-hover:text-white transition-colors">
                    {doctor.name}
                  </h3>
                  <p className="text-muted-foreground group-hover:text-white/80 transition-colors mb-4">
                    {doctor.specialty}
                  </p>

                  <div className="flex items-center mb-4 text-sm text-muted-foreground group-hover:text-white/80 transition-colors">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 mr-2 text-brand-blue group-hover:text-white transition-colors"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                    <span>
                      Next Available:{" "}
                      {index % 3 === 0
                        ? "Today"
                        : index % 2 === 0
                        ? "Tomorrow"
                        : "In 2 days"}
                    </span>
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t border-gray-100 group-hover:border-white/20 transition-colors">
                    <Link
                      href={`doctors/${doctor.name}`}
                      className="text-brand-blue font-medium group-hover:text-white transition-colors"
                    >
                      View Profile
                    </Link>
                    <Link
                      href={`/appointments/book?doctor`}
                      className="px-3 py-1 bg-brand-blue text-white rounded-md hover:bg-brand-red transition-colors group-hover:bg-white group-hover:text-brand-blue"
                    >
                      Book Now
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-center mt-8">
            <Link href="/doctors">
              <Button
                variant="outline"
                className="border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white transition-colors"
              >
                View All Doctors
              </Button>
            </Link>
          </div>
        </div>
      </section> */}

      {/* Why Choose Us */}
      <section className="w-full py-[60px] md:py-[100px]">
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
      <section className="w-full pb-[60px] md:pb-[100px] bg-gradient-to-b from-brand-blue/10 to-brand-blue/5 pt-[60px] md:pt-[100px]">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Blogs
              </h2>
            </div>
          </div>

          {!BlogsData ? (
            <div className="text-center py-12 text-gray-500">
              Loading blogs...
            </div>
          ) : BlogsData.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              No blog posts available at the moment.
            </div>
          ) : (
            <div className="container mx-auto mt-[60px]">
              <div className="flex flex-col md:flex-row gap-6 md:gap-8">
                {/* Latest (Featured) Blog – first item */}
                {BlogsData[0] && (
                  <div
                    className="w-full md:w-[66%] h-auto md:h-[555px] p-6 rounded-2xl"
                    style={{
                      border: "1px solid #00000024",
                      boxShadow: "0px 0px 8px 1px #0c002014",
                    }}
                  >
                    <div className="relative h-[200px] md:h-[365px] w-full rounded-lg overflow-hidden">
                      <Image
                        src={BlogsData[0].img || "/placeholder-blog.jpg"}
                        alt={BlogsData[0].title || "Blog image"}
                        fill
                        className="object-cover"
                      />
                    </div>

                    <div className="mt-6 flex justify-between">
                      <div>
                        <span className="text-[16px] font-medium text-[#EC5C35]">
                          Latest
                        </span>
                        <h2 className="mt-3 text-2xl md:text-[28px] font-semibold leading-tight text-[#292219] line-clamp-1">
                          {BlogsData[0].title}
                        </h2>
                        <p className="mt-4 text-[16px] font-normal leading-relaxed text-[#292219] line-clamp-1 ">
                          {BlogsData[0].short_desc}
                        </p>
                      </div>

                      <div className="mt-[20px] flex justify-end">
                        <Link
                          href={`/blogs/${BlogsData[0].id}`}
                          className="inline-flex items-center text-brand-blue hover:text-brand-red font-medium"
                        >
                          <div className="w-[20px] h-[20px]">
                            <Image
                              src={ArrowLeft}
                              alt="New image"
                              width={30}
                              height={20}
                            />
                          </div>
                        </Link>
                      </div>
                    </div>
                  </div>
                )}

                {/* Previous Blogs – rest of the list */}
                <div
                  className="w-full md:w-[34%] rounded-2xl p-6"
                  style={{
                    border: "1px solid #00000024",
                    boxShadow: "0px 0px 8px 1px #0c002014",
                  }}
                >
                  <span className="text-[16px] font-medium text-[#EC5C35] block mb-4">
                    Previous Posts
                  </span>

                  {BlogsData.slice(1).map((item) => (
                    <div key={item.id}>
                      <Link href={`/blogs/${item.id}`} className="block group">
                        <h3 className="font-semibold text-[20px] leading-tight text-[#292219] group-hover:text-brand-blue transition-colors line-clamp-1">
                          {item.title}
                        </h3>
                        <p className="mt-3 text-[15px] leading-relaxed text-[#292219]/90 line-clamp-2">
                          {item.short_desc}
                        </p>
                      </Link>
                      <hr className="my-[18px] border-gray-200" />
                    </div>
                  ))}

                  {BlogsData.length <= 1 && (
                    <p className="text-gray-500 text-center py-8">
                      No previous posts available
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
      {/* <section className="w-full pb-[60px] md:pb-[100px] bg-gradient-to-b from-brand-blue/10 to-brand-blue/5 pt-[60px] md:pt-[100px]">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Blogs
              </h2>
            </div>
          </div>
          <div className="container mx-auto">
            <div className="mt-[60px] flex flex-col md:flex-row">
              <div
                className="w-full md:w-[66%] h-auto md:h-[555px] p-[24px] rounded-[12px]"
                style={{
                  border: " 1px solid #00000024",
                  boxShadow: "0px 0px 0px 1px #0c002014",
                }}
              >
                <div className="relative h-[200px] md:h-[365px] w-full rounded-[6px] overflow-hidden">
                  <Image
                    src={BlogsData[0]?.img}
                    alt="New image"
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="mt-[18px] flex justify-between items-center">
                  <div>
                    <span className="text-[16px] font-[500] leading-[100%] text-[#EC5C35]">
                      Latest
                    </span>
                    <h2 className="mt-[10px] text-[28px] font-[600] leading-[110%] text-[#292219]">
                      {BlogsData[0]?.title}
                    </h2>
                    <p className="mt-[10px] text-[16px] font-[400] leading-[120%] text-[#292219]">
                      {BlogsData[0]?.short_desc}
                    </p>
                  </div>

                  <Link href="/blogs/blog_one">
                    <div className="relative w-[32px] h-[32px]">
                      <Image
                        src={ArrowLeft}
                        alt="New image"
                        fill
                        className="object-cover"
                      />
                    </div>
                  </Link>
                </div>
              </div>

              <div
                className="h-auto md:h-[555px] w-full md:w-[34%] rounded-[12px] p-[24px] mt-10 md:mt-0 md:ms-[20px]"
                style={{
                  border: "1px solid #00000024",
                  boxShadow: "0px 0px 0px 1px #0c002014",
                }}
              >
                <span className="text-[16px] font-[500] leading-[100%] text-[#EC5C35]">
                  Previous
                </span>
                {BlogsData?.slice(1)?.map((items, index) => {
                  return (
                    <>
                      <div className="mt-[16px]" key={index}>
                        <Link href="/blogs/blog_two">
                          <h3 className="font-[600] text-[20px] leading-[100%] text-[#292219] truncate">
                            {items?.title}
                          </h3>
                          <p className="newText font-[400] text-[16px] leading-[120%] text-[#292219] mt-[12px] line-clamp-2">
                            {items?.short_desc}
                          </p>
                        </Link>
                      </div>
                      <hr className="my-[28px]" />
                    </>
                  );
                })}
                
              </div>
            </div>
          </div>
        </div>
      </section> */}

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
              <div className="aspect-video overflow-hidden rounded-lg  md:w-[550px] md:h-[450px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d5947.885862736922!2d55.3163129!3d25.2639858!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f5da20409526b%3A0xffac4622fa6c8534!2sSmart%20Care%20Polyclinic!5e1!3m2!1sen!2s!4v1768546317551!5m2!1sen!2s"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full object-contain"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
