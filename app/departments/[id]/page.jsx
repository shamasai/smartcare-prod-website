import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { getSupabaseServer } from "@/lib/supabase-server";
import { SITE_URL, SITE_NAME, NAP } from "@/lib/site";
import { whatsappHref } from "@/lib/whatsapp";
import { DepartmentPanels } from "./department-panels";
import { DepartmentRelated } from "@/components/department-related";

export const revalidate = 3600; // ISR - revalidate every hour

/**
 * Server-rendered, so a department's description, services, reasons-to-choose
 * and FAQs are all in the HTML.
 *
 * Previously every one of those was fetched in a `useEffect`, which left a
 * crawler with about ninety words of page chrome on what should be one of the
 * site's strongest landing pages ("dentist in Deira", "gynaecologist Dubai").
 * FAQs use native <details> rather than a JS accordion so the answers are in
 * the markup and match the FAQPage structured data.
 */

async function getDepartment(name) {
  const supabase = getSupabaseServer();

  const { data: department, error } = await supabase
    .from("departments")
    .select("*")
    .eq("name", name)
    .order("created_at", { ascending: false })
    .maybeSingle();

  if (error) console.warn(`Department lookup failed: ${error.message}`);
  if (!department) return null;

  const related = async (table) => {
    const { data } = await supabase
      .from(table)
      .select("*")
      .eq("department_id", department.department_id)
      .order("created_at", { ascending: false });
    return data || [];
  };

  const [services, whyChoose, faqs] = await Promise.all([
    related("departments_services"),
    related("departments_why_choose"),
    related("departments_faqs"),
  ]);

  return { department, services, whyChoose, faqs };
}

export default async function DepartmentPage({ params }) {
  const { id } = await params;
  const name = decodeURIComponent(id || "");
  const result = await getDepartment(name);

  if (!result) notFound();

  const { department, services, whyChoose, faqs } = result;
  const url = `${SITE_URL}/departments/${encodeURIComponent(department.name)}`;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalClinic",
        "@id": `${url}#department`,
        name: `${department.name} — ${SITE_NAME}`,
        url,
        ...(department.desc && { description: department.desc }),
        ...(department.cover_img && { image: department.cover_img }),
        medicalSpecialty: department.name,
        parentOrganization: { "@id": `${SITE_URL}/#clinic` },
        telephone: NAP.telephone,
        address: {
          "@type": "PostalAddress",
          streetAddress: NAP.streetAddress,
          addressLocality: NAP.addressLocality,
          addressRegion: NAP.addressRegion,
          addressCountry: NAP.addressCountry,
        },
        ...(services.length && {
          availableService: services.map((service) => ({
            "@type": "MedicalProcedure",
            name: service.des,
          })),
        }),
      },
      ...(faqs.length
        ? [
            {
              "@type": "FAQPage",
              "@id": `${url}#faq`,
              mainEntity: faqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: { "@type": "Answer", text: faq.answer },
              })),
            },
          ]
        : []),
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Departments",
            item: `${SITE_URL}/departments`,
          },
          { "@type": "ListItem", position: 3, name: department.name, item: url },
        ],
      },
    ],
  };

  return (
    <div className="flex flex-col min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <section className="w-full py-12 md:py-[20px] bg-primary/5">
        <div className="container px-4 md:px-6">
          <nav
            className="mb-6 flex flex-wrap items-center gap-2 text-sm text-muted-foreground"
            aria-label="Breadcrumb"
          >
            <Link href="/" className="hover:text-brand-blue">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/departments" className="hover:text-brand-blue">
              Departments
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-foreground">
              {department.name}
            </span>
          </nav>

          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 xl:grid-cols-[1fr_600px]">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  {department.name}
                </h1>
                <p className="max-w-[600px] text-muted-foreground md:text-xl">
                  {department.desc || department.short_desc}
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Link href="/appointments/book">
                  <Button size="lg">Book Appointment</Button>
                </Link>
                <a
                  href={whatsappHref({
                    topic: department.name,
                    path: `/departments/${encodeURIComponent(department.name)}`,
                  })}
                  data-wa-source="department-hero"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button size="lg" variant="outline">
                    Ask on WhatsApp
                  </Button>
                </a>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <div className="relative h-[300px] w-full md:h-[500px]">
                <Image
                  src={
                    department.cover_img?.trim()
                      ? department.cover_img
                      : "/placeholder.svg?height=400&width=800"
                  }
                  alt={`${department.name} at ${SITE_NAME}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 600px"
                  priority
                  className="object-contain rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-[20px]">
        <div className="container px-4 md:px-6">
          <DepartmentPanels services={services} whyChoose={whyChoose} />
        </div>
      </section>

      <DepartmentRelated departmentName={department.name} />

      {faqs.length > 0 && (
        <section className="w-full pb-12 md:pb-[20px]">
          <div className="container px-4 md:px-6">
            <h2 className="text-2xl font-bold mb-6">
              Frequently Asked Questions
            </h2>
            <div className="divide-y rounded-lg border">
              {faqs.map((faq) => (
                <details key={faq.id} className="group px-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-left font-medium">
                    {faq.question}
                    <span
                      className="ml-4 shrink-0 text-brand-blue transition-transform group-open:rotate-45"
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </summary>
                  <p className="pb-4 pr-8 text-muted-foreground">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
