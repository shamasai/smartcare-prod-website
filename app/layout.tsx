import type React from "react";
import "@/app/globals.css";
import type { Metadata } from "next";
import { Montserrat, Poppins } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { StructuredData } from "@/components/structured-data";
import Script from "next/script";
import { Toaster } from "sonner";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["700"], // Bold
  variable: "--font-montserrat",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400"], // Regular
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: {
    default: "Smartcare Polyclinic Dubai | Premier Healthcare Services",
    template: "%s | Smartcare Polyclinic Dubai",
  },
  description:
    "Leading healthcare provider in Dubai offering specialized medical services, expert doctors, and advanced treatments. Book appointments online for cardiology, neurology, pediatrics and more.",
  keywords:
    "hospital Dubai, medical center Dubai, healthcare Dubai, doctors in Dubai, specialist clinic Dubai, cardiology Dubai, neurology Dubai, pediatrics Dubai, appointment booking Dubai",
  authors: [{ name: "Smartcare Polyclinic" }],
  creator: "Smartcare Polyclinic",
  publisher: "Smartcare Polyclinic",
  robots: "index, follow",
  alternates: {
    canonical: "https://smartcarepolyclinic.com",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://smartcarepolyclinic.com",
    title: "Smartcare Polyclinic Dubai | Premier Healthcare Services",
    description:
      "Leading healthcare provider in Dubai offering specialized medical services, expert doctors, and advanced treatments.",
    siteName: "Smartcare Polyclinic Dubai",
    images: [
      {
        url: "https://smartcarepolyclinic.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Smartcare Polyclinic Dubai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Smartcare Polyclinic Dubai | Premier Healthcare Services",
    description:
      "Leading healthcare provider in Dubai offering specialized medical services, expert doctors, and advanced treatments.",
    images: ["https://smartcarepolyclinic.com/twitter-image.jpg"],
  },
  generator: "v0.dev",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-59ZHZVC8');
            `,
          }}
        />
        {/* End Google Tag Manager */}
      </head>
      <body
        className={`${montserrat.variable} ${poppins.variable} font-poppins`}
      >
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-59ZHZVC8"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        <ThemeProvider attribute="class" defaultTheme="light">
          <div className="relative flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Toaster richColors position="top-right" />
            <Footer />
          </div>

          <a
            href="https://wa.me/97143793562" // ← Change to your correct number
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-float"
            aria-label="Chat on WhatsApp"
          >
            <img
              src="https://cdn2.iconfinder.com/data/icons/social-messaging-ui-color-shapes-2-free/128/social-whatsapp-circle-1024.png"
              alt="WhatsApp"
              width={60}
              height={60}
            />
          </a>
          {/* Zoho SalesIQ Scripts */}
          {/* <Script id="zoho-salesiq-init" strategy="afterInteractive">
            {`
              window.$zoho = window.$zoho || {};
              $zoho.salesiq = $zoho.salesiq || { ready: function () {} };
            `}
          </Script>
          <Script
            id="zsiqscript"
            src="https://salesiq.zohopublic.com/widget?wc=siq14bf9e3133b37f6bf0b74b49fbab813cb7d8b5c5108d3e8a0711a04acdb15086"
            defer
          />
          <div id="zsiqwidget" /> */}
        </ThemeProvider>
        <StructuredData />
      </body>
    </html>
  );
}
