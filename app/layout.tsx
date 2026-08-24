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
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION } from "@/lib/site";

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
