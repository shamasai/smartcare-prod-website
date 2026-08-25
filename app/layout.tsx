import type React from "react";
import "@/app/globals.css";
import type { Metadata } from "next";
import { Montserrat, Poppins } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { StructuredData } from "@/components/structured-data";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { ContactTracking } from "@/components/contact-tracking";
import Script from "next/script";
import { Toaster } from "sonner";
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION } from "@/lib/site";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["700", "800", "900"], // Bold, Extrabold (hero headline), Black (Smart Aesthetics)
  variable: "--font-montserrat",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"], // Regular, Medium, Semibold, Bold (Smart Aesthetics buttons)
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Premier Healthcare Services`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords:
    "clinic Deira Dubai, GP doctor Deira, dentist Deira Dubai, gynaecologist Dubai, health checkup Dubai, medical center Deira, DHA licensed clinic Dubai, AI diagnostics Dubai, health packages Dubai",
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  robots: "index, follow",
  // Set NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION to add Search Console's meta tag.
  // Harmless when unset — verification may already be done via DNS or GTM.
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION && {
    verification: {
      google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    },
  }),
  openGraph: {
    type: "website",
    locale: "en_AE",
    url: SITE_URL,
    title: `${SITE_NAME} | Premier Healthcare Services`,
    description: SITE_DESCRIPTION,
    siteName: SITE_NAME,
    images: [
      {
        url: `${SITE_URL}/smartCare_hero.jpg`,
        width: 1200,
        height: 630,
        alt: SITE_NAME,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | Premier Healthcare Services`,
    description: SITE_DESCRIPTION,
    images: [`${SITE_URL}/smartCare_hero.jpg`],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // ThemeProvider stamps class/style onto <html> on the client, which the
    // server render cannot know about — suppress just that mismatch.
    <html lang="en" suppressHydrationWarning>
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

          <WhatsAppFloat />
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
        <ContactTracking />
      </body>
    </html>
  );
}
