import { BUSINESS_NAME, SITE_URL } from "@/lib/seo";

export const BUSINESS_ID = `${SITE_URL}/#business`;

const AREA_SERVED = [
  "Sacramento",
  "Elk Grove",
  "Rancho Cordova",
  "Folsom",
  "Roseville",
  "Citrus Heights",
  "Carmichael",
].map((name) => ({
  "@type": "City",
  name,
}));

export function getAutoRepairSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    "@id": BUSINESS_ID,
    name: BUSINESS_NAME,
    url: SITE_URL,
    telephone: "+1-916-955-8735",
    email: "btechbmwservice@gmail.com",
    image: `${SITE_URL}/images/hero-poster.jpg`,
    description:
      "Independent BMW maintenance, diagnostics and mechanical repair in Sacramento, CA with over 30 years of specialized BMW experience.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "7500 14th Ave #8",
      addressLocality: "Sacramento",
      addressRegion: "CA",
      postalCode: "95820",
      addressCountry: "US",
    },
    // TODO: Add GeoCoordinates (latitude, longitude) once supplied by owner.
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
        ],
        opens: "06:00",
        closes: "13:00",
      },
    ],
    areaServed: AREA_SERVED,
    brand: {
      "@type": "Brand",
      name: "BMW",
    },
    employee: {
      "@type": "Person",
      name: "Brian Ingram",
      jobTitle: "Owner",
    },
    sameAs: [
      "https://www.facebook.com/p/B-Tech-BMW-Service-61574383389434/",
    ],
  };
}

export function getBreadcrumbSchema(
  items: { name: string; path: string }[]
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function getServiceSchema(params: {
  name: string;
  description: string;
  path: string;
}): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: params.name,
    serviceType: params.name,
    description: params.description,
    url: `${SITE_URL}${params.path}`,
    provider: {
      "@id": BUSINESS_ID,
    },
    areaServed: AREA_SERVED,
  };
}

export function getFaqSchema(
  faqs: { question: string; answer: string }[]
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function getContactPageSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Btech BMW Service & Repair",
    url: `${SITE_URL}/contact-us`,
    mainEntity: {
      "@id": BUSINESS_ID,
    },
  };
}
