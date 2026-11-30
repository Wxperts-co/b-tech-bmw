import type { Metadata } from "next";

export const SITE_URL = "https://www.btechbmwservice.com";
export const BUSINESS_NAME = "Btech BMW Service & Repair";

export interface PageSeoConfig {
  title: string;
  description: string;
  path: string;
  image: string;
  imageAlt: string;
}

export function buildPageMetadata(config: PageSeoConfig): Metadata {
  const fullUrl = `${SITE_URL}${config.path === "/" ? "/" : config.path}`;
  const fullImage = `${SITE_URL}${config.image}`;

  return {
    title: {
      absolute: config.title,
    },
    description: config.description,
    alternates: {
      canonical: config.path,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: BUSINESS_NAME,
      title: config.title,
      description: config.description,
      url: fullUrl,
      images: [
        {
          url: fullImage,
          width: 1200,
          height: 630,
          alt: config.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: config.title,
      description: config.description,
      images: [fullImage],
    },
  };
}

export const STATIC_PAGE_SEO: Record<string, PageSeoConfig> = {
  home: {
    title: "Independent BMW Repair in Sacramento, CA | Btech BMW",
    description:
      "Independent BMW maintenance, diagnostics and mechanical repair in Sacramento, CA. Over 30 years of BMW experience. Call (916) 955-8735.",
    path: "/",
    image: "/images/hero-poster.jpg",
    imageAlt: "Btech BMW Service independent BMW workshop in Sacramento, CA",
  },
  about: {
    title: "About Brian Ingram & Btech BMW | Sacramento, CA",
    description:
      "Meet owner Brian Ingram with 30+ years of BMW repair and restoration experience in Sacramento, CA. Independent BMW specialist since 1974 2002 work.",
    path: "/about-us",
    image: "/images/about-brian.jpg",
    imageAlt: "Brian Ingram, owner of Btech BMW Service in Sacramento, CA",
  },
  contact: {
    title: "Contact Btech BMW | Sacramento BMW Service Center",
    description:
      "Contact Btech BMW Service at 7500 14th Ave #8 in Sacramento, CA. Call (916) 955-8735 or message us Mon–Fri 6 AM–1 PM by appointment.",
    path: "/contact-us",
    image: "/images/contact-us-bg.jpg",
    imageAlt: "Contact Btech BMW Service in Sacramento, California",
  },
  book: {
    title: "Book BMW Service Appointment | Sacramento | Btech BMW",
    description:
      "Schedule your BMW maintenance, diagnostics or repair appointment in Sacramento, CA. Open Mon–Fri 6 AM–1 PM by appointment. Call (916) 955-8735.",
    path: "/book-appointment",
    image: "/images/service-section-bg-1.jpg",
    imageAlt: "Schedule a BMW service appointment in Sacramento, CA",
  },
  serviceArea: {
    title: "BMW Service Area in Sacramento & Beyond | Btech BMW",
    description:
      "Independent BMW repair in Sacramento, Elk Grove, Roseville, Folsom, Rancho Cordova, the Bay Area, Arizona and Oregon. Call (916) 955-8735.",
    path: "/service-area",
    image: "/images/about-sacramento-bridge.jpg",
    imageAlt: "Sacramento Tower Bridge and Greater Sacramento BMW service area",
  },
  gallery: {
    title: "BMW Repair & Service Gallery | Sacramento | Btech BMW",
    description:
      "Inside our Sacramento BMW workshop: engine repairs, M brakes, diagnostics, suspension and transmission work. Independent BMW care.",
    path: "/gallery",
    image: "/images/gallery/1.jpg",
    imageAlt: "BMW engine bay service at Btech BMW Service in Sacramento",
  },
  servicesHub: {
    title: "BMW Repair & Maintenance Services | Sacramento | Btech BMW",
    description:
      "Complete BMW maintenance, diagnostics, engine, transmission, brake, suspension and cooling system repair in Sacramento, CA. Call (916) 955-8735.",
    path: "/services",
    image: "/images/service-section-bg-1.jpg",
    imageAlt: "Comprehensive BMW repair and maintenance in Sacramento, CA",
  },
  modelsHub: {
    title: "BMW Models We Service in Sacramento | Btech BMW",
    description:
      "Specialized service for BMW M Series, X Series, 3/5/7 Series sedans, coupes and classic BMWs in Sacramento, CA. Call (916) 955-8735.",
    path: "/models",
    image: "/images/models/bmw-lineup.jpg",
    imageAlt: "BMW models serviced at Btech BMW Service in Sacramento, CA",
  },
  privacyPolicy: {
    title: "Privacy Policy | Btech BMW Service Sacramento",
    description:
      "Privacy policy for Btech BMW Service in Sacramento, CA covering contact and BMW service appointment form data.",
    path: "/privacy-policy",
    image: "/images/breadcrumb-bg.jpg",
    imageAlt: "Btech BMW Service privacy policy",
  },
};

export const SERVICE_SEO: Record<
  string,
  { title: string; description: string; imageAlt: string }
> = {
  "oil-change-routine-maintenance": {
    title: "BMW Oil Change & Maintenance in Sacramento | Btech BMW",
    description:
      "BMW-approved synthetic oil, OEM filters and a multi-point inspection. Independent BMW specialist in Sacramento. Call (916) 955-8735 or book online.",
    imageAlt: "BMW synthetic oil change in Sacramento, CA",
  },
  "engine-repair-overhaul": {
    title: "BMW Engine Repair & Overhaul in Sacramento | Btech BMW",
    description:
      "BMW oil leaks, timing, gasket repairs and complete engine overhauls in Sacramento, CA. Over 30 years of BMW experience. Call (916) 955-8735.",
    imageAlt: "BMW engine repair and overhaul in Sacramento, CA",
  },
  "transmission-service-repair": {
    title: "BMW Transmission Service in Sacramento | Btech BMW",
    description:
      "Automatic, DCT and manual BMW transmission fluid service, diagnostics and repair in Sacramento, CA. Independent BMW shop. Call (916) 955-8735.",
    imageAlt: "BMW transmission service and repair in Sacramento, CA",
  },
  "brake-service-replacement": {
    title: "BMW Brake Service & Repair in Sacramento | Btech BMW",
    description:
      "BMW brake pad, rotor, wear sensor and fluid service in Sacramento, CA. Independent BMW specialist for safe stopping. Call (916) 955-8735.",
    imageAlt: "BMW brake rotor and caliper service in Sacramento, CA",
  },
  "suspension-steering-repair": {
    title: "BMW Suspension & Steering in Sacramento | Btech BMW",
    description:
      "BMW control arms, struts, shocks, tie rods and steering repair in Sacramento, CA. Restore BMW handling and ride quality. Call (916) 955-8735.",
    imageAlt: "BMW suspension and steering repair in Sacramento, CA",
  },
  "bmw-diagnostics": {
    title: "BMW Diagnostics & Check Engine Light | Sacramento",
    description:
      "BMW-specific diagnostics for warning lights, drivability and electrical faults. Sacramento independent shop. Book online.",
    imageAlt: "BMW computer diagnostics in Sacramento, CA",
  },
  "cooling-system-service": {
    title: "BMW Cooling System Repair in Sacramento | Btech BMW",
    description:
      "BMW water pumps, thermostats, radiators, expansion tanks and coolant leak repair in Sacramento, CA. Independent BMW shop. Call (916) 955-8735.",
    imageAlt: "BMW cooling system radiator and fan repair in Sacramento, CA",
  },
  "electrical-system-repair": {
    title: "BMW Electrical Repair in Sacramento | Btech BMW",
    description:
      "BMW battery registration, alternators, starters, parasitic draw and module troubleshooting in Sacramento, CA. Call (916) 955-8735.",
    imageAlt: "BMW electrical system and alternator repair in Sacramento, CA",
  },
  "exhaust-system-service": {
    title: "BMW Exhaust Repair in Sacramento | Btech BMW Service",
    description:
      "Exhaust leaks, O2 sensors, flex pipes and catalytic converter work on BMWs. Independent Sacramento shop. Call (916) 955-8735.",
    imageAlt: "BMW exhaust system service in Sacramento, CA",
  },
  "general-repair-maintenance": {
    title: "General BMW Repair & Maintenance | Sacramento | Btech BMW",
    description:
      "Scheduled BMW maintenance, fluid leaks, tune-ups and mechanical repairs for classic and modern BMWs in Sacramento, CA. Call (916) 955-8735.",
    imageAlt: "General BMW maintenance and repair in Sacramento, CA",
  },
};

export const MODEL_SEO: Record<
  string,
  { title: string; description: string; imageAlt: string }
> = {
  "bmw-m-series": {
    title: "BMW M Series Service in Sacramento | Btech BMW",
    description:
      "M2–M8 maintenance, DCT and differential service, cooling and brakes. Independent BMW specialist in Sacramento.",
    imageAlt: "BMW M Series performance service in Sacramento, CA",
  },
  "bmw-x-series": {
    title: "BMW X Series Service in Sacramento | Btech BMW",
    description:
      "X1–X7 and XM maintenance, xDrive transfer case service, air suspension and brakes in Sacramento, CA. Call (916) 955-8735.",
    imageAlt: "BMW X Series SUV service in Sacramento, CA",
  },
  "bmw-sedans": {
    title: "BMW 3, 5 & 7 Series Service in Sacramento | Btech BMW",
    description:
      "Independent maintenance, turbo, timing, brake and electrical repair for BMW 3, 5 and 7 Series sedans in Sacramento, CA.",
    imageAlt: "BMW 3, 5 and 7 Series sedan service in Sacramento, CA",
  },
  "bmw-coupes-gran-coupes": {
    title: "BMW Coupes & Gran Coupes Service | Sacramento | Btech BMW",
    description:
      "Maintenance, suspension, drivetrain and diagnostics for BMW 2, 4, 6 and 8 Series coupes in Sacramento, CA. Call (916) 955-8735.",
    imageAlt: "BMW Coupe and Gran Coupe service in Sacramento, CA",
  },
  "classic-bmws": {
    title: "Classic BMW Repair & Restoration | Sacramento | Btech BMW",
    description:
      "Specialized care for BMW 2002, E30, E36, E46, E39 and E60 classics in Sacramento, CA. 30+ years experience. Call (916) 955-8735.",
    imageAlt: "Classic BMW repair and restoration in Sacramento, CA",
  },
};
