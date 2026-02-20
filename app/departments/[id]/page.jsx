"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HeartPulse, CheckCircle2 } from "lucide-react";
import { GetDepartmentsByName, GetDepartmentsNews } from "@/Network/Department";
import { useRouter, useParams } from "next/navigation";
import supabase from "@/SupabaseConfig";

export default function DepartmentPage() {
  const params = useParams();
  const router = useRouter();
  const [departmentsDetail, setDepartmentsDetail] = useState();
  const [DepartmentNews, setDepartmentNews] = useState();
  const [DepartmentWhyChoose, setDepartmentWhyChoose] = useState();
  const [DepartmentServices, setDepartmentServices] = useState();
  const [DepartmentFaqs, setDepartmentFaqs] = useState();
  const { id } = params;

  console.log("Raw params.id from URL:", id);
  console.log("Decoded name:", decodeURIComponent(id || ""));
  // const fetchDetparmentDetail = async () => {
  //   const Name = id ? decodeURIComponent(id) : "";
  //   console.log(Name);
  //   const encodedName = encodeURIComponent(Name);
  //   const response = await GetDepartmentsByName(encodedName);
  //   setDepartmentsDetail(response?.data);
  // };
  const fetchDetparmentDetail = async () => {
    const Name = id ? decodeURIComponent(id) : "";
    console.log(Name);
    const encodedName = encodeURIComponent(Name);
    const { data, error } = await supabase
      .from("departments")
      .select("*")
      .eq("name", Name)
      .order("created_at", { ascending: false })
      .single();

    if (error) console.error(error);
    else setDepartmentsDetail(data || null);
  };

  const fetchDepartmentWhyChoose = async (id) => {
    const { data, error } = await supabase
      .from("departments_why_choose")
      .select("*")
      .eq("department_id", id)
      .order("created_at", { ascending: false });

    if (error) console.error(error);
    else setDepartmentWhyChoose(data || null);
  };

  const fetchDepartmentServices = async (id) => {
    const { data, error } = await supabase
      .from("departments_services")
      .select("*")
      .eq("department_id", id)
      .order("created_at", { ascending: false });

    if (error) console.error(error);
    else setDepartmentServices(data || null);
  };

  const fetchDepartmentFaqs = async (id) => {
    const { data, error } = await supabase
      .from("departments_faqs")
      .select("*")
      .eq("department_id", id)
      .order("created_at", { ascending: false });

    if (error) console.error(error);
    else setDepartmentFaqs(data || null);
  };
  const fetchDepartmentNews = async (id) => {
    const response = await GetDepartmentsNews(id);
    setDepartmentNews(response?.data);
  };

  useEffect(() => {
    fetchDetparmentDetail();
  }, []);

  useEffect(() => {
    if (departmentsDetail) {
      fetchDepartmentNews(departmentsDetail?.id);
      fetchDepartmentWhyChoose(departmentsDetail?.department_id);
      fetchDepartmentServices(departmentsDetail?.department_id);
      fetchDepartmentFaqs(departmentsDetail?.department_id);
    }
  }, [departmentsDetail]);

  const handleSerivceClick = async (data) => {
    console.log("Service data:", data);
    await localStorage.setItem("Service_detail", JSON.stringify(data));
    router.push(`/service/${data?.des.replace(/\s+/g, "-")}`);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <section className="w-full py-12 md:py-[20px] bg-primary/5">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 xl:grid-cols-[1fr_600px]">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                    {departmentsDetail?.name}
                  </h1>
                </div>
                <p className="max-w-[600px] text-muted-foreground md:text-xl">
                  {departmentsDetail?.desc}
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Link href="/appointments/book">
                  <Button size="lg">Book Appointment</Button>
                </Link>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <div className="relative h-[300px] w-full md:h-[500px]">
                <Image
                  src={
                    departmentsDetail?.cover_img === null ||
                    departmentsDetail?.cover_img === ""
                      ? "/placeholder.svg?height=400&width=800"
                      : `${departmentsDetail?.cover_img}`
                  }
                  alt={departmentsDetail?.name || "image not found"}
                  fill
                  className="object-contain rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* <section className="w-full pt-12 md:pt-24 lg:pt-32 px-6">
        <div className="container px-4 md:px-6">
          <h2 className="text-2xl font-bold mb-4">News</h2>
          {DepartmentNews?.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-1">
              {DepartmentNews?.map((service, index) => (
                <div
                  key={service.id}
                  className="group flex items-center relative"
                >
                  <div className="relative h-[100px] w-[100px]">
                    <Image
                      src={service.image_url || "/placeholder.svg"}
                      alt={service.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  </div>
                  <div className="bg-white p-6 relative z-20">
                    <h3 className="text-2xl font-bold mb-2 group-hover:text-brand-blue transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground group-hover:text-gray-700 transition-colors">
                      {service?.content}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p>No News Found</p>
          )}
        </div>
      </section> */}
      <section className="w-full py-12 md:py-[20px]">
        <div className="container px-4 md:px-6">
          <Tabs defaultValue="services" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="services">Services</TabsTrigger>
              <TabsTrigger value="News">Why Choose Us?</TabsTrigger>
            </TabsList>
            <TabsContent value="services" className="mt-6">
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold mb-4">Our Services</h2>
                  <div className="grid gap-4 md:grid-cols-2">
                    {DepartmentServices?.map((service, index) => (
                      <div
                        key={service?.id}
                        className="flex items-start space-x-2 cursor-pointer"
                        onClick={() => handleSerivceClick(service)}
                      >
                        <CheckCircle2 className="h-5 w-5 text-primary mt-0.5" />
                        <span>{service?.des}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="News" className="mt-6">
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold mb-4">Why Choose Us?</h2>
                  {DepartmentWhyChoose?.map((item, index) => (
                    <div
                      key={item?.id}
                      className="flex items-start space-x-2 cursor-pointer"
                      // onClick={() => handleSerivceClick(service)}
                    >
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5" />
                      <span>{item?.des}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>
      <section className="w-full pb-12 md:pb-[20px]">
        <div className="container px-4 md:px-6">
          <h2 className="text-2xl font-bold mb-6">
            Frequently Asked Questions
          </h2>
          <Accordion type="single" collapsible className="w-full">
            {DepartmentFaqs?.map((item, index) => (
              <AccordionItem value={`faq-${index + 1}`} key={item?.id}>
                <AccordionTrigger>{item?.question}</AccordionTrigger>
                <AccordionContent>{item?.answer}</AccordionContent>
              </AccordionItem>
            ))}

            {/* <AccordionItem value="faq-2">
              <AccordionTrigger>
                How do I schedule an appointment?
              </AccordionTrigger>
              <AccordionContent>
                You can schedule an appointment by clicking the "Book
                Appointment" button above, calling our office, or using our
                online booking system on the appointments page.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="faq-3">
              <AccordionTrigger>
                Are your services covered by insurance?
              </AccordionTrigger>
              <AccordionContent>
                Many of our services are covered by insurance, but coverage
                varies by provider and plan. Please contact your insurance
                provider or our office to verify coverage before your visit.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="faq-4">
              <AccordionTrigger>What are your office hours?</AccordionTrigger>
              <AccordionContent>
                Our office hours are Monday through Friday, 8:00 AM to 5:00 PM.
                Some departments may offer extended hours or weekend
                appointments; please check with our team for availability.
              </AccordionContent>
            </AccordionItem> */}
          </Accordion>
        </div>
      </section>
    </div>
  );
}
