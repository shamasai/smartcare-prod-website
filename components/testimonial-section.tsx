import { Card, CardContent } from "@/components/ui/card";
import { Quote } from "lucide-react";

export function TestimonialSection() {
  return (
    <section className="w-full pb-[60px] md:pb-[100px] bg-white pt-[60px] md:pt-[100px]">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Patient Testimonials
            </h2>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
              Hear what our patients have to say about their experience at
              Smartcare Polyclinic
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-6 mt-8 md:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardContent className="p-6 space-y-4">
              <Quote className="h-8 w-8 text-primary" />
              <p className="text-muted-foreground">
                "The clinic has a very professional setup. Dr. Amani toom time
                to listen and explain, and the staff are attentive and polite. I
                felt comfortable and well cared for from start to finish."
              </p>
              {/* <div>
                <p className="font-semibold">John Smith</p>
                <p className="text-sm text-muted-foreground">
                  Cardiology Patient
                </p>
              </div> */}
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 space-y-4">
              <Quote className="h-8 w-8 text-primary" />
              <p className="text-muted-foreground">
                "The services are reasonably priced without compromising on
                quality. I appreciated the clear pricing and affordable health
                packages. Thumbs Up!"
              </p>
              {/* <div>
                <p className="font-semibold">Maria Garcia</p>
                <p className="text-sm text-muted-foreground">Regular Patient</p>
              </div> */}
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 space-y-4">
              <Quote className="h-8 w-8 text-primary" />
              <p className="text-muted-foreground">
               "Booking was smooth and I was seen quickly without long waiting times. The whole visit felt organized and efficient, which really saves time."
              </p>
              {/* <div>
                <p className="font-semibold">Robert Johnson</p>
                <p className="text-sm text-muted-foreground">
                  Parent of Pediatric Patients
                </p>
              </div> */}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
