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

  const userString =
    localStorage.getItem("User") || sessionStorage.getItem("User");
  const UserData = userString ? JSON.parse(userString) : null;

  const PaymentMethod = localStorage.getItem("payment");
  const packagePrice = localStorage.getItem("SelectedpackagePrice");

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

  const handlePayment = async () => {
    try {
      const response = await fetch(
        "https://backend-9x8p.smartcareclinic.ae/api/tabby/create-session",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            amount: packagePrice || 100,
            currency: "AED",
            orderId: id,
            customer: {
              name: UserData?.first_name,
              email: "otp.success@tabby.ai", //UserData?.email,
              phone: "+971500000001", //UserData?.phone,
              address: "",
            },
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`Payment session creation failed: ${response.status}`);
      }

      const sessionData = await response.json();

      // Handle the response with checkoutUrl
      if (sessionData.checkoutUrl) {
        // Store any needed data in localStorage or state before redirect
        localStorage.setItem("paymentSession", JSON.stringify(sessionData));

        // Redirect to Tabby checkout URL
        window.location.href = sessionData.checkoutUrl;
      } else {
        // Handle case where no checkoutUrl (e.g., rejected)
        console.error("No checkout URL available:", sessionData);
        // Optional: Show error toast
        // toast({ title: 'Payment Failed', description: 'Unable to create payment session.', variant: 'destructive' });
      }
    } catch (error) {
      console.error("Payment error:", error);
      // Optional: Show error toast
      // toast({ title: 'Payment Error', description: error.message, variant: 'destructive' });
    }
  };

  const handleStripepayment = async () => {
    try {
      const response = await fetch(
        "https://backend-9x8p.smartcareclinic.ae/v1/stripe/create-checkout-session",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            amount: packagePrice * 100 || 2000,
            currency: "aed",
            name: "Gold ",
            orderId: id,
            userId: UserData?.uid,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`Payment session creation failed: ${response.status}`);
      }

      const sessionData = await response.json();

      // Handle the response with checkoutUrl
      if (sessionData.url) {
        // Store any needed data in localStorage or state before redirect
        localStorage.setItem("paymentSession", JSON.stringify(sessionData));

        // Redirect to Tabby checkout URL
        window.location.href = sessionData.url;
      } else {
        // Handle case where no checkoutUrl (e.g., rejected)
        console.error("No checkout URL available:", sessionData);
        // Optional: Show error toast
        // toast({ title: 'Payment Failed', description: 'Unable to create payment session.', variant: 'destructive' });
      }
    } catch (error) {
      console.error("Payment error:", error);
      // Optional: Show error toast
      // toast({ title: 'Payment Error', description: error.message, variant: 'destructive' });
    }
  };

  // const handlepaymentContinueClick=()=>{}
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
            <div className="flex justify-between">
              {/* <Link href="/" className="w-[200px]">
                <Button variant="outline" className="w-full">
                  Return to Home
                </Button>
              </Link> */}
              {PaymentMethod === "self" ? (
                ""
              ) : (
                <div className="w-[200px] h-[60px] ms-5 ">
                  <Button
                    variant="outline"
                    className="w-full h-full bg-blue-600 text-white"
                    onClick={
                      PaymentMethod === "bycard"
                        ? handlePayment
                        : handleStripepayment
                    }
                  >
                    Continue Payment
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
