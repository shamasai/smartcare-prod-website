"use client";

import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { CheckCircle2 } from "lucide-react";

/**
 * The Services / Why Choose Us tabs.
 *
 * `forceMount` matters here: Radix unmounts the inactive panel by default, so
 * half of the department's content never reached the HTML. Both panels are now
 * always in the markup — the inactive one is hidden, not absent.
 */
export function DepartmentPanels({ services, whyChoose }) {
  const router = useRouter();

  const openService = (service) => {
    localStorage.setItem("Service_detail", JSON.stringify(service));
    router.push(`/service/${service?.des?.replace(/\s+/g, "-")}`);
  };

  return (
    <Tabs defaultValue="services" className="w-full">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="services">Services</TabsTrigger>
        <TabsTrigger value="why">Why Choose Us?</TabsTrigger>
      </TabsList>

      <TabsContent
        value="services"
        forceMount
        className="mt-6 data-[state=inactive]:hidden"
      >
        <Card>
          <CardContent className="p-6">
            <h2 className="text-2xl font-bold mb-4">Our Services</h2>
            {services?.length ? (
              <div className="grid gap-4 md:grid-cols-2">
                {services.map((service) => (
                  <button
                    type="button"
                    key={service?.id}
                    className="flex items-start space-x-2 text-left"
                    onClick={() => openService(service)}
                  >
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                    <span>{service?.des}</span>
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground">
                Service details are being updated. Call us on +971 (0) 4379 3562
                and we&apos;ll talk you through what this department offers.
              </p>
            )}
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent
        value="why"
        forceMount
        className="mt-6 data-[state=inactive]:hidden"
      >
        <Card>
          <CardContent className="p-6">
            <h2 className="text-2xl font-bold mb-4">Why Choose Us?</h2>
            {whyChoose?.length ? (
              <div className="space-y-2">
                {whyChoose.map((item) => (
                  <div key={item?.id} className="flex items-start space-x-2">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                    <span>{item?.des}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground">
                DHA-licensed clinicians, same-day appointments and honest advice
                — every plan starts with a proper consultation.
              </p>
            )}
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
