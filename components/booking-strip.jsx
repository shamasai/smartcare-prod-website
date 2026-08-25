import Link from "next/link";
import { Button } from "@/components/ui/button";

const steps = [
  { label: "STEP 1", text: "Choose a department or doctor" },
  { label: "STEP 2", text: "Pick a time that suits you" },
  { label: "STEP 3", text: "Get instant confirmation" },
];

/** Dark "book in under a minute" strip that sits directly under the hero. */
export function BookingStrip() {
  // Tight top gap: the hero's trust-badge row already hangs below the hero
  // card, so a full section's worth of padding there reads as a hole. The
  // !py-0 cancels the 40px vertical padding globals.css puts on .container.
  return (
    <section className="w-full pt-6 pb-7 md:pt-8 md:pb-8">
      <div className="container !py-0 px-4 md:px-6">
        <div className="grid items-center gap-6 rounded-[20px] bg-[#12263a] px-6 py-8 text-white md:gap-8 md:px-10 md:py-11 lg:grid-cols-[240px_1fr_1fr_1fr_auto]">
          <div>
            <div className="font-montserrat text-2xl font-bold leading-[1.25]">
              Book in under a minute
            </div>
            <div className="mt-2 text-[13px] leading-[1.55] text-[#9fb3c8]">
              No account needed. Confirmation by WhatsApp or SMS.
            </div>
          </div>

          {steps.map((step) => (
            <div
              key={step.label}
              className="border-t border-white/15 pt-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0"
            >
              <div className="text-[11px] font-semibold tracking-[0.1em] text-[#7fb3d8]">
                {step.label}
              </div>
              <div className="mt-2 text-base font-medium leading-[1.4]">
                {step.text}
              </div>
            </div>
          ))}

          <Link
            href="/appointments/book"
            aria-label="Start booking an appointment"
            className="justify-self-start"
          >
            <Button
              size="lg"
              className="whitespace-nowrap rounded-full bg-brand-red px-[30px] py-4 text-base font-medium text-white hover:bg-brand-red/90"
            >
              Start booking →
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
