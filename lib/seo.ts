import type { Metadata } from "next";

export const SITE_URL = "https://www.btechbmwservice.com";
export const BUSINESS_NAME = "BTech BMW Service & Repair";

export interface PageSeoConfig {
  title: string;
  description: string;
  path: string;
  image: string;
  imageAlt: string;
  keywords?: string[];
}

export function buildPageMetadata(config: PageSeoConfig): Metadata {
  const fullUrl = `${SITE_URL}${config.path === "/" ? "/" : config.path}`;
  const fullImage = `${SITE_URL}${config.image}`;

  return {
    title: {
      absolute: config.title,
    },
    description: config.description,
    ...(config.keywords && config.keywords.length > 0
      ? { keywords: config.keywords }
      : {}),
    alternates: {
      canonical: fullUrl,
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
    title: "Repair & Maintenance in Sacramento, CA | BTech BMW Service",
    description:
      "BTech BMW Service delivers expert repairs and maintenance in Sacramento, backed by 30+ years’ experience, BAR certification, OEM-quality parts, and advanced diagnostics.",
    keywords: [
      "BMW repair in Sacramento, CA",
      "BMW Maintenance Service Sacramento, CA",
      "BMW service in Sacramento, CA",
      "BMW service centre in Sacramento, CA",
      "BMW mechanic in Sacramento, CA",
      "BMW engine repair in Sacramento, CA",
      "BMW Workshop in Sacramento, CA",
      "BMW car service near me",
      "Affordable BMW service in Sacramento, CA",
      "BMW Service cost Sacramento, CA",
      "BMW car mechanic",
      "BMW engine repair",
    ],
    path: "/",
    image: "/images/hero-poster.jpg",
    imageAlt: "BTech BMW Service independent BMW workshop in Sacramento, CA",
  },
  about: {
    title: "About-us -BTech BMW Service | Specialist Workshop Sacramento",
    description:
      "Meet owner Brian Ingram with 30+ years of BMW repair and restoration experience in Sacramento, CA. Independent BMW specialist since 1974 2002 work.",
    path: "/about-us",
    image: "/images/about-brian.jpg",
    imageAlt: "Brian Ingram, owner of BTech BMW Service in Sacramento, CA",
  },
  contact: {
    title: "Contact BTech BMW | Sacramento BMW Service Center",
    description:
      "Contact BTech BMW Service at 7500 14th Ave #8 in Sacramento, CA. Call (916) 955-8735 or message us Mon–Fri 6 AM–1 PM by appointment.",
    path: "/contact-us",
    image: "/images/contact-us-bg.jpg",
    imageAlt: "Contact BTech BMW Service in Sacramento, California",
  },
  book: {
    title: "Book BMW Service Appointment | Sacramento | BTech BMW",
    description:
      "Schedule your BMW maintenance, diagnostics or repair appointment in Sacramento, CA. Open Mon–Fri 6 AM–1 PM by appointment. Call (916) 955-8735.",
    path: "/book-appointment",
    image: "/images/service-section-bg-1.jpg",
    imageAlt: "Schedule a BMW service appointment in Sacramento, CA",
  },
  serviceArea: {
    title: "Service Area- BMW Service Centre Sacramento, CA | BTech BMW",
    description:
      "BTech BMW Service in Sacramento, CA serves surrounding areas with expert BMW maintenance, diagnostics, and repairs—schedule your service appointment today.",
    path: "/service-area",
    image: "/images/about-sacramento-bridge.jpg",
    imageAlt: "Sacramento Tower Bridge and Greater Sacramento BMW service area",
  },
  gallery: {
    title: "Gallery-BMW Car Service in Sacramento, CA | BTech BMW",
    description:
      "BTech BMW Service in Sacramento, CA provides reliable BMW car service, routine maintenance, diagnostics, and repairs—schedule your appointment today.",
    path: "/gallery",
    image: "/images/gallery/1.jpg",
    imageAlt: "BMW engine bay service at BTech BMW Service in Sacramento",
  },
  servicesHub: {
    title: "BMW Repair & Maintenance Services | Sacramento | BTech BMW",
    description:
      "Complete BMW maintenance, diagnostics, engine, transmission, brake, suspension and cooling system repair in Sacramento, CA. Call (916) 955-8735.",
    path: "/services",
    image: "/images/service-section-bg-1.jpg",
    imageAlt: "Comprehensive BMW repair and maintenance in Sacramento, CA",
  },
  modelsHub: {
    title: "Affordable BMW Models Service in Sacramento, CA | BTech BMW",
    description:
      "BTech BMW Service in Sacramento, CA offers affordable maintenance for sedans, coupes, Gran Coupes, M Series, and classics—book today.",
    path: "/models",
    image: "/images/models/bmw-lineup.jpg",
    imageAlt: "BMW models serviced at BTech BMW Service in Sacramento, CA",
  },
  privacyPolicy: {
    title: "Privacy Policy | BTech BMW Service Sacramento",
    description:
      "Privacy policy for BTech BMW Service in Sacramento, CA covering contact and BMW service appointment form data.",
    path: "/privacy-policy",
    image: "/images/breadcrumb-bg.jpg",
    imageAlt: "BTech BMW Service privacy policy",
  },
};

export const SERVICE_SEO: Record<
  string,
  { title: string; description: string; imageAlt: string }
> = {
  "oil-change-routine-maintenance": {
    title: "Oil Change & Maintenance in Sacramento, CA | BTech BMW Service",
    description:
      "BTech BMW Service in Sacramento, CA provides expert oil changes and scheduled maintenance to keep your vehicle running smoothly—book today.",
    imageAlt: "BMW synthetic oil change in Sacramento, CA",
  },
  "engine-repair-overhaul": {
    title: "Engine Repair &Overhaul in Sacramento, CA | BTech BMW Service",
    description:
      "BTech BMW Service in Sacramento, CA delivers expert engine repair and complete overhauls to restore peak performance—book your appointment today.",
    imageAlt: "BMW engine repair and overhaul in Sacramento, CA",
  },
  "transmission-service-repair": {
    title: "Transmission Service & Repair in Sacramento, CA | BTech BMW",
    description:
      "BTech BMW Service in Sacramento, CA provides specialized transmission maintenance and repair for smooth, reliable shifting—schedule your transmission service today.",
    imageAlt: "BMW transmission service and repair in Sacramento, CA",
  },
  "brake-service-replacement": {
    title: "Brake Service & Replacement in Sacramento, CA | BTech BMW",
    description:
      "BTech BMW Service in Sacramento, CA delivers expert brake service and pad replacement for safe stopping—book a brake inspection today.",
    imageAlt: "BMW brake rotor and caliper service in Sacramento, CA",
  },
  "suspension-steering-repair": {
    title: "Suspension & Steering Repair in Sacramento, CA | BTech BMW",
    description:
      "BTech BMW Service in Sacramento, CA provides expert suspension and steering repair for precise handling and comfort—schedule suspension service today.",
    imageAlt: "BMW suspension and steering repair in Sacramento, CA",
  },
  "bmw-diagnostics": {
    title: "BMW Diagnostics in Sacramento, CA | BTech BMW Service",
    description:
      "BTech BMW Service in Sacramento, CA offers advanced BMW diagnostics using factory-grade tools to pinpoint issues accurately—schedule your diagnostic today.",
    imageAlt: "BMW computer diagnostics in Sacramento, CA",
  },
  "cooling-system-service": {
    title: "Cooling System Service in Sacramento, CA | BTech BMW",
    description:
      "BTech BMW Service in Sacramento, CA provides expert cooling system service and repair to prevent overheating—request your service today.",
    imageAlt: "BMW cooling system radiator and fan repair in Sacramento, CA",
  },
  "electrical-system-repair": {
    title: "Electrical System Repair in Sacramento, CA | BTech BMW Service",
    description:
      "BTech BMW Service in Sacramento, CA offers expert electrical system diagnostics and repair to resolve complex faults—diagnose your issue today.",
    imageAlt: "BMW electrical system and alternator repair in Sacramento, CA",
  },
  "exhaust-system-service": {
    title: "Exhaust Repair in Sacramento, CA| BTech BMW Service",
    description:
      "BTech BMW Service in Sacramento, CA provides expert exhaust system repair and emissions service for optimal performance—schedule your appointment today.",
    imageAlt: "BMW exhaust system service in Sacramento, CA",
  },
  "general-repair-maintenance": {
    title: "General Repair and Maintenance Sacramento, CA | BTech BMW",
    description:
      "BTech BMW Service in Sacramento, CA provides reliable general repair and scheduled maintenance with OEM-quality parts and 30+ years of BMW expertise.",
    imageAlt: "General BMW maintenance and repair in Sacramento, CA",
  },
};

export const MODEL_SEO: Record<
  string,
  { title: string; description: string; imageAlt: string }
> = {
  "bmw-m-series": {
    title: "BMW M Series Service in Sacramento | BTech BMW",
    description:
      "M2–M8 maintenance, DCT and differential service, cooling and brakes. Independent BMW specialist in Sacramento.",
    imageAlt: "BMW M Series performance service in Sacramento, CA",
  },
  "bmw-x-series": {
    title: "BMW X Series Service in Sacramento | BTech BMW",
    description:
      "X1–X7 and XM maintenance, xDrive transfer case service, air suspension and brakes in Sacramento, CA. Call (916) 955-8735.",
    imageAlt: "BMW X Series SUV service in Sacramento, CA",
  },
  "bmw-sedans": {
    title: "BMW 3, 5 & 7 Series Service in Sacramento | BTech BMW",
    description:
      "Independent maintenance, turbo, timing, brake and electrical repair for BMW 3, 5 and 7 Series sedans in Sacramento, CA.",
    imageAlt: "BMW 3, 5 and 7 Series sedan service in Sacramento, CA",
  },
  "bmw-coupes-gran-coupes": {
    title: "BMW Coupes & Gran Coupes Service | Sacramento | BTech BMW",
    description:
      "Maintenance, suspension, drivetrain and diagnostics for BMW 2, 4, 6 and 8 Series coupes in Sacramento, CA. Call (916) 955-8735.",
    imageAlt: "BMW Coupe and Gran Coupe service in Sacramento, CA",
  },
  "classic-bmws": {
    title: "Classic BMW Repair & Restoration | Sacramento | BTech BMW",
    description:
      "Specialized care for BMW 2002, E30, E36, E46, E39 and E60 classics in Sacramento, CA. 30+ years experience. Call (916) 955-8735.",
    imageAlt: "Classic BMW repair and restoration in Sacramento, CA",
  },
};
