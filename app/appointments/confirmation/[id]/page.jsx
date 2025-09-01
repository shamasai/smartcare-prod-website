"use client";

import { useEffect, use } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Copy } from "lucide-react"; // Removed unused icons
import { useToast } from "@/hooks/use-toast";

export default function ConfirmationPage({ params }) {
  const { toast } = useToast();
  const { id } = use(params); // Changed from use(params) to direct destructuring

  useEffect(() => {
    // Show success toast when page loads
    toast({
      title: "Appointment Confirmed!",
      description: "Your appointment has been successfully booked.",
      variant: "success",
    });
  }, [toast]);

  // Function to handle copying the appointment number
  const handleCopy = () => {
    // Debugging: Log to ensure id is valid
    console.log("Copying ID:", id);

    // Check if clipboard API is available
    if (!navigator.clipboard) {
      toast({
        title: "Error",
        description: "Clipboard API not supported in this browser.",
        variant: "destructive",
      });
      return;
    }

    navigator.clipboard
      .writeText(id)
      .then(() => {
        // alert("Number copied");
      })
      .catch((err) => {
        console.error("Copy failed:", err);
        // alert("try Again");
      });
  };

  return (
    <div className="flex flex-col min-h-screen">
      <section className="w-full py-12 md:py-24 lg:py-32 bg-primary/5">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <div className="flex justify-center mb-4">
                <div className="rounded-full bg-green-100 p-3">
                  <CheckCircle2 className="h-12 w-12 text-green-600" />
                </div>
              </div>
              <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl">
                Appointment Confirmed!
              </h1>
              <div className="flex items-center justify-center space-x-2">
                <p className="text-3xl font-semibold tracking-tighter sm:text-3xl">
                  Appointment Number: {id}
                </p>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleCopy}
                  title="Copy appointment number"
                  aria-label="Copy appointment number"
                >
                  <Copy className="h-5 w-5" />
                </Button>
              </div>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                Your appointment has been successfully booked. We look forward
                to seeing you!
              </p>
            </div>

            <Link href="/" className="w-[200px]">
              <Button variant="outline" className="w-full">
                Return to Home
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
