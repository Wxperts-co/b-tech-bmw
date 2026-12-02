import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { SITE_URL, BUSINESS_NAME } from "@/lib/seo";
import JsonLd from "@/components/common/JsonLd";
import { getAutoRepairSchema, getWebSiteSchema } from "@/lib/schema";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BUSINESS_NAME} | Sacramento, CA`,
    template: "%s | Btech BMW",
  },
  description:
    "Independent BMW maintenance, diagnostics and mechanical repair in Sacramento, CA. Over 30 years of BMW experience. Call (916) 955-8735.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: BUSINESS_NAME,
    title: `${BUSINESS_NAME} | Sacramento, CA`,
    description:
      "Independent BMW maintenance, diagnostics and mechanical repair in Sacramento, CA.",
    url: `${SITE_URL}/`,
    images: [
      {
        url: `${SITE_URL}/images/hero-poster.jpg`,
        width: 1200,
        height: 630,
        alt: "Btech BMW Service & Repair in Sacramento, CA",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BUSINESS_NAME} | Sacramento, CA`,
    description:
      "Independent BMW maintenance, diagnostics and mechanical repair in Sacramento, CA.",
    images: [`${SITE_URL}/images/hero-poster.jpg`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "NypBKH_F7BgeioJ8wS6dMre0JJyuieKFX53pQgkQMBk",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full bg-[#030712] text-white antialiased">
      <body className="min-h-full flex flex-col font-sans selection:bg-[#0088CE] selection:text-white">
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-NGZ4LGT3"
          strategy="afterInteractive"
        />
        <Script id="google-tag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>
        <JsonLd data={[getAutoRepairSchema(), getWebSiteSchema()]} />
        {children}
      </body>
    </html>
  );
}

