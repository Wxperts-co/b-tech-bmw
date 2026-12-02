import { BUSINESS_NAME, SITE_URL, STATIC_PAGE_SEO } from "@/lib/seo";
import servicesData from "@/data/services.json";
import modelsData from "@/data/models.json";

export const BUSINESS_ID = `${SITE_URL}/#business`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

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
  containedInPlace: {
    "@type": "State",
    name: "California",
  },
}));

const EXTENDED_AREA_SERVED = [
  ...AREA_SERVED,
  { "@type": "Place", name: "San Francisco Bay Area" },
  { "@type": "State", name: "Arizona" },
  { "@type": "State", name: "Oregon" },
];

export function getWebSiteSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: BUSINESS_NAME,
    alternateName: "BTech BMW Service",
    url: `${SITE_URL}/`,
    inLanguage: "en-US",
    publisher: {
      "@id": BUSINESS_ID,
    },
  };
}

export function getAutoRepairSchema(): Record<string, unknown> {
  const services = servicesData as {
    slug: string;
    title: string;
    heroDescription: string;
  }[];

  return {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    "@id": BUSINESS_ID,
    name: BUSINESS_NAME,
    alternateName: "BTech BMW Service",
    url: `${SITE_URL}/`,
    telephone: "+1-916-955-8735",
    email: "btechbmwservice@gmail.com",
    priceRange: "$$",
    currenciesAccepted: "USD",
    paymentAccepted: "Cash, Credit Card, Debit Card",
    logo: `${SITE_URL}/images/hero-poster.jpg`,
    image: [
      `${SITE_URL}/images/hero-poster.jpg`,
      `${SITE_URL}/images/about-brian.jpg`,
      `${SITE_URL}/images/service-section-bg-1.jpg`,
    ],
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
    knowsAbout: [
      "BMW Repair",
      "BMW Maintenance",
      "BMW Diagnostics",
      "BMW Engine Repair & Overhaul",
      "BMW Transmission Service",
      "BMW Brake Service",
      "BMW Suspension & Steering Repair",
      "BMW Cooling System Service",
      "BMW Electrical System Repair",
      "Classic BMW Restoration",
    ],
    founder: {
      "@type": "Person",
      name: "Brian Ingram",
      jobTitle: "Owner",
    },
    employee: {
      "@type": "Person",
      name: "Brian Ingram",
      jobTitle: "Owner",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "BMW Repair & Maintenance Services",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.heroDescription,
          url: `${SITE_URL}/services/${service.slug}`,
        },
      })),
    },
    potentialAction: {
      "@type": "ReserveAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/book-appointment`,
        actionPlatform: [
          "http://schema.org/DesktopWebPlatform",
          "http://schema.org/MobileWebPlatform",
        ],
      },
      result: {
        "@type": "Reservation",
        name: "BMW Service Appointment",
      },
    },
    sameAs: [
      "https://www.facebook.com/p/B-Tech-BMW-Service-61574383389434/",
    ],
  };
}

export function getWebPageSchema(params: {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: string;
  mainEntityId?: string;
}): Record<string, unknown> {
  const fullUrl = `${SITE_URL}${params.path === "/" ? "/" : params.path}`;
  return {
    "@context": "https://schema.org",
    "@type": params.type || "WebPage",
    "@id": `${fullUrl}#webpage`,
    url: fullUrl,
    name: params.title,
    description: params.description,
    inLanguage: "en-US",
    isPartOf: {
      "@id": WEBSITE_ID,
    },
    about: {
      "@id": BUSINESS_ID,
    },
    ...(params.image
      ? {
          primaryImageOfPage: {
            "@type": "ImageObject",
            url: `${SITE_URL}${params.image}`,
          },
        }
      : {}),
    ...(params.mainEntityId
      ? {
          mainEntity: {
            "@id": params.mainEntityId,
          },
        }
      : {}),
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
  image?: string;
  includes?: string[];
  extendedArea?: boolean;
}): Record<string, unknown> {
  const fullUrl = `${SITE_URL}${params.path}`;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${fullUrl}#service`,
    name: params.name,
    serviceType: params.name,
    description: params.description,
    url: fullUrl,
    ...(params.image ? { image: `${SITE_URL}${params.image}` } : {}),
    provider: {
      "@id": BUSINESS_ID,
    },
    brand: {
      "@type": "Brand",
      name: "BMW",
    },
    areaServed: params.extendedArea ? EXTENDED_AREA_SERVED : AREA_SERVED,
    ...(params.includes && params.includes.length > 0
      ? {
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: `${params.name} Checklist`,
            itemListElement: params.includes.map((item) => ({
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: item,
              },
            })),
          },
        }
      : {}),
    potentialAction: {
      "@type": "ReserveAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/book-appointment`,
      },
    },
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

export function getAboutPageSchemas(): Record<string, unknown>[] {
  const seo = STATIC_PAGE_SEO.about;
  return [
    getWebPageSchema({
      title: seo.title,
      description: seo.description,
      path: seo.path,
      image: seo.image,
      type: "AboutPage",
      mainEntityId: BUSINESS_ID,
    }),
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: "Brian Ingram",
      jobTitle: "Owner & BMW Specialist",
      description:
        "Independent BMW specialist with 30+ years of BMW repair and restoration experience in Sacramento, CA.",
      image: `${SITE_URL}/images/about-brian.jpg`,
      worksFor: {
        "@id": BUSINESS_ID,
      },
    },
  ];
}

export function getServicesItemListSchema(): Record<string, unknown> {
  const services = servicesData as {
    slug: string;
    title: string;
    heroDescription: string;
    image: string;
  }[];

  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "BMW Repair and Maintenance Services in Sacramento, CA",
    numberOfItems: services.length,
    itemListElement: services.map((service, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: service.title,
      url: `${SITE_URL}/services/${service.slug}`,
      item: {
        "@type": "Service",
        name: service.title,
        description: service.heroDescription,
        image: `${SITE_URL}${service.image}`,
        url: `${SITE_URL}/services/${service.slug}`,
        provider: {
          "@id": BUSINESS_ID,
        },
      },
    })),
  };
}

export function getModelsItemListSchema(): Record<string, unknown> {
  const models = modelsData as {
    slug: string;
    title: string;
    heroDescription: string;
    image: string;
  }[];

  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "BMW Models Serviced in Sacramento, CA",
    numberOfItems: models.length,
    itemListElement: models.map((model, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: model.title,
      url: `${SITE_URL}/models/${model.slug}`,
      item: {
        "@type": "Service",
        name: `${model.title} Service & Repair`,
        description: model.heroDescription,
        image: `${SITE_URL}${model.image}`,
        url: `${SITE_URL}/models/${model.slug}`,
        provider: {
          "@id": BUSINESS_ID,
        },
      },
    })),
  };
}

export function getGalleryPageSchema(
  images: { src: string; alt: string }[]
): Record<string, unknown> {
  const seo = STATIC_PAGE_SEO.gallery;
  return {
    "@context": "https://schema.org",
    "@type": ["CollectionPage", "ImageGallery"],
    "@id": `${SITE_URL}/gallery#webpage`,
    url: `${SITE_URL}/gallery`,
    name: seo.title,
    description: seo.description,
    inLanguage: "en-US",
    isPartOf: {
      "@id": WEBSITE_ID,
    },
    about: {
      "@id": BUSINESS_ID,
    },
    hasPart: images.map((img) => ({
      "@type": "ImageObject",
      contentUrl: `${SITE_URL}${img.src}`,
      url: `${SITE_URL}${img.src}`,
      name: img.alt,
      caption: img.alt,
    })),
  };
}

export function getContactPageSchema(): Record<string, unknown> {
  const seo = STATIC_PAGE_SEO.contact;
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${SITE_URL}/contact-us#webpage`,
    name: seo.title,
    description: seo.description,
    url: `${SITE_URL}/contact-us`,
    inLanguage: "en-US",
    isPartOf: {
      "@id": WEBSITE_ID,
    },
    mainEntity: {
      "@id": BUSINESS_ID,
    },
  };
}

export function getBookAppointmentPageSchema(): Record<string, unknown> {
  const seo = STATIC_PAGE_SEO.book;
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}/book-appointment#webpage`,
    name: seo.title,
    description: seo.description,
    url: `${SITE_URL}/book-appointment`,
    inLanguage: "en-US",
    isPartOf: {
      "@id": WEBSITE_ID,
    },
    mainEntity: {
      "@id": BUSINESS_ID,
    },
    potentialAction: {
      "@type": "ReserveAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/book-appointment`,
        actionPlatform: [
          "http://schema.org/DesktopWebPlatform",
          "http://schema.org/MobileWebPlatform",
        ],
      },
      result: {
        "@type": "Reservation",
        name: "BMW Service Appointment",
      },
    },
  };
}
