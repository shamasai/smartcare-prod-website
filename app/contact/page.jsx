"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
} from "lucide-react";
import contact_hero from "../../public/Banners/Contact-Us.jpg";
import { Base_url } from "@/Network/BaseUrl";
import supabase from "@/SupabaseConfig";
import { PageBanner } from "@/components/page-banner";

export default function ContactPage() {
  // State for form inputs
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState(null); // For success/error messages
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [user, setUser] = useState(null);
  useEffect(() => {
    const userString =
      localStorage.getItem("User") || sessionStorage.getItem("User");
    const UserData = userString ? JSON.parse(userString) : null;
    setUser(UserData);
  }, []);

  // Handle form submission
  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   setIsSubmitting(true);
  //   setStatus(null);

  //   const formData = {
  //     // uid: "",
  //     first_name: firstName,
  //     last_name: lastName,
  //     email: email,
  //     phone: phone,
  //     subject: subject,
  //     message: message,
  //   };

  //   try {
  //     const response = await fetch(`${Base_url}/v1/contact/add`, {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //       },
  //       body: JSON.stringify(formData),
  //     });

  //     if (response.ok) {
  //       setStatus({ type: "success", message: "Message sent successfully!" });
  //       // Reset form
  //       setFirstName("");
  //       setLastName("");
  //       setEmail("");
  //       setPhone("");
  //       setSubject("");
  //       setMessage("");
  //     } else {
  //       const errorData = await response.json();
  //       setStatus({
  //         type: "error",
  //         message:
  //           errorData.message || "Failed to send message. Please try again.",
  //       });
  //     }
  //   } catch (error) {
  //     setStatus({
  //       type: "error",
  //       message: "An error occurred. Please try again later.",
  //     });
  //   } finally {
  //     setIsSubmitting(false);
  //   }
  // };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus(null);
    const { error } = await supabase.from("contact").insert([
      {
        first_name: firstName,
        last_name: lastName,
        email: email,
        phone: phone,
        subject: subject,
        message: message,
      },
    ]);
    if (error) {
      setStatus({
        type: "error",
        message: "An error occurred. Please try again later.",
      });
    }
    setFirstName("");
    setLastName("");
    setEmail("");
    setPhone("");
    setSubject("");
    setMessage("");

    setStatus({ type: "success", message: "Message sent successfully!" });
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* <section className="w-full py-12 md:py-24 lg:py-32 bg-primary/5">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                Contact Us
              </h1>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                We're here to help. Reach out to us with any questions or to
                schedule an appointment.
              </p>
            </div>
          </div>
        </div>
      </section> */}

      <PageBanner src={contact_hero} alt="Contact Smart Care Polyclinic" />

      <section className="w-full pt-10 pb-12 md:pt-12 md:pb-16">
        <div className="container !py-0 px-4 md:px-6">
          <div className="mb-10 text-center">
            <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Contact Smart Care Polyclinic
            </h1>
            <p className="mx-auto mt-3 max-w-[700px] text-muted-foreground md:text-lg">
              29 Doha Centre, Al Maktoum Rd, Deira, Dubai. Call{" "}
              <a className="text-brand-blue hover:underline" href="tel:+97143793562">
                +971 (0) 4379 3562
              </a>{" "}
              or message us on WhatsApp — we reply the same day.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12">
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold tracking-tighter mb-4">
                  Get In Touch/Feedback
                </h2>
                <p className="text-muted-foreground">
                  Fill out the form and our team will get back to you within 24
                  hours.
                </p>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="first-name">First name</Label>
                    <Input
                      id="first-name"
                      placeholder="Enter your first name"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="last-name">Last name</Label>
                    <Input
                      id="last-name"
                      placeholder="Enter your last name"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    placeholder="Enter your phone number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input
                    id="subject"
                    placeholder="Enter the subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    placeholder="Enter your message"
                    className="min-h-[120px]"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>
                {status && (
                  <div
                    className={`text-sm ${
                      status.type === "success"
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {status.message}
                  </div>
                )}

                <Button
                  type="submit"
                  className="w-full bg-brand-blue hover:bg-brand-blue/90"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </Button>
                {/* {user ? (
                  <>
                   
                  </>
                ) : (
                  <>
                    <Link href={"/login"}>
                      <Button
                        type="submit"
                        className="w-full bg-brand-blue hover:bg-brand-blue/90"
                      >
                        Login
                      </Button>
                    </Link>
                  </>
                )} */}
              </form>
            </div>
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold tracking-tighter mb-4">
                  Contact Information
                </h2>
                <p className="text-muted-foreground">
                  Visit us at our location or reach out through any of the
                  channels below.
                </p>
              </div>
              <div className="space-y-4">
                {/* <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <MapPin className="h-6 w-6 text-brand-red mt-0.5" />
                      <div>
                        <h3 className="font-bold">Our Location</h3>
                        <p className="text-muted-foreground">
                          123 Healthcare Avenue, Dubai Healthcare City
                          <br />
                          Dubai, United Arab Emirates
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card> */}
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <Phone className="h-6 w-6 text-brand-red mt-0.5" />
                      <div>
                        <h3 className="font-bold">Phone</h3>
                        <p className="text-muted-foreground">
                          Main: +971 (0) 4379 3562
                          <br />
                          Emergency: +971 (0) 4379 3562
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <Mail className="h-6 w-6 text-brand-red mt-0.5" />
                      <div>
                        <h3 className="font-bold">Email</h3>
                        <p className="text-muted-foreground">
                          General Inquiries: smart@smcare.ae
                          <br />
                          Appointments: smart@smcare.ae
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <Clock className="h-6 w-6 text-brand-red mt-0.5" />
                      <div>
                        <h3 className="font-bold">Working Hours</h3>
                        <p className="text-muted-foreground">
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
                  </CardContent>
                </Card>
              </div>
              <div>
                <h3 className="font-bold mb-2">Follow Us</h3>
                <div className="flex space-x-4">
                  <Link
                    href="https://www.facebook.com/profile.php?id=61579755227282"
                    className="p-2 rounded-full bg-brand-blue/10 hover:bg-brand-blue/20"
                  >
                    <Facebook className="h-5 w-5 text-brand-blue" />
                  </Link>

                  <Link
                    href="https://www.instagram.com/smartcareclinic.ae"
                    className="p-2 rounded-full bg-brand-blue/10 hover:bg-brand-blue/20"
                  >
                    <Instagram className="h-5 w-5 text-brand-blue" />
                  </Link>
                  {/* <Link
                    href="https://www.linkedin.com/company/smart-care-polyclinic/"
                    className="p-2 rounded-full bg-brand-blue/10 hover:bg-brand-blue/20"
                  >
                    <Linkedin className="h-5 w-5 text-brand-blue" />
                  </Link> */}
                  <Link
                    href="https://www.tiktok.com/@smartcareclinic.ae"
                    className="p-2 rounded-full bg-brand-blue/10 hover:bg-brand-blue/20"
                  >
                    <img
                      src="https://www.tiktok.com/favicon.ico"
                      alt="TikTok"
                      className="h-5 w-5"
                    />
                    <span className="sr-only">TikTok</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 lg:py-32 bg-muted/50">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-10">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
                Find Us
              </h2>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                29 Doha Centre, Al Maktoum Rd, Deira, Dubai — a few minutes from
                Al Rigga metro.
              </p>
            </div>
          </div>
          <div className="flex justify-center items-center">
            {/* <Image
              src="/placeholder.svg?height=500&width=1200"
              alt="Map location of Smart Care Polyclinic"
              width={1200}
              height={500}
              className="w-full h-full object-cover"
            /> */}
            {/* A fixed 1100x500 box overflowed the container on anything
                narrower, and on phones `h-auto` gave the iframe no height at
                all. The frame is now fluid with its own aspect ratio. */}
            <div className="mx-auto w-full max-w-[1100px] overflow-hidden rounded-2xl border border-[#e5e9f0] shadow-sm">
              <iframe
                title="Map showing Smart Care Polyclinic, 29 Doha Centre, Al Maktoum Rd, Deira, Dubai"
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d5947.885862736922!2d55.3163129!3d25.2639858!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f5da20409526b%3A0xffac4622fa6c8534!2sSmart%20Care%20Polyclinic!5e1!3m2!1sen!2s!4v1768546317551!5m2!1sen!2s"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-[300px] w-full border-0 sm:h-[380px] md:h-[460px]"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
