import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import ServiceDetailContent, {
  type ServiceItem,
} from "@/components/inner-page/ServiceDetailContent";
import servicesData from "@/data/services.json";
import JsonLd from "@/components/common/JsonLd";
import {
  getBreadcrumbSchema,
  getFaqSchema,
  getServiceSchema,
  getWebPageSchema,
} from "@/lib/schema";
import { buildPageMetadata, SERVICE_SEO, SITE_URL } from "@/lib/seo";

const serviceFaqs = [
  {
    question: "How often should I service my BMW?",
    answer:
      "Service intervals vary according to model, mileage, operating conditions and manufacturer recommendations.",
  },
  {
    question: "Can you perform major BMW engine repairs?",
    answer:
      "Yes. Our engine services include extensive mechanical repairs and complete overhauls when necessary.",
  },
  {
    question: "Do you use OEM BMW parts?",
    answer:
      "We prioritize OEM and high-quality replacement parts appropriate to the repair.",
  },
  {
    question: "Can I book an appointment for a check engine light?",
    answer: "Yes. Contact us to arrange a diagnostic assessment.",
  },
];

const services = servicesData as ServiceItem[];

export function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    return {
      title: "Service Not Found",
    };
  }

  const seo = SERVICE_SEO[service.slug];
  return buildPageMetadata({
    title: seo?.title || `${service.title} | BTech BMW`,
    description: seo?.description || service.heroDescription,
    path: `/services/${service.slug}`,
    image: service.image,
    imageAlt: seo?.imageAlt || service.title,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  const seo = SERVICE_SEO[service.slug];
  const servicePath = `/services/${service.slug}`;

  return (
    <>
      <JsonLd
        data={[
          getWebPageSchema({
            title: seo?.title || service.title,
            description: seo?.description || service.heroDescription,
            path: servicePath,
            image: service.image,
            mainEntityId: `${SITE_URL}${servicePath}#service`,
          }),
          getServiceSchema({
            name: service.title,
            description: seo?.description || service.heroDescription,
            path: servicePath,
            image: service.image,
            includes: service.includes,
          }),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.title, path: servicePath },
          ]),
          getFaqSchema(
            service.faqs && service.faqs.length > 0 ? service.faqs : serviceFaqs
          ),
        ]}
      />
      <Header />
      <main>
        <ServiceDetailContent service={service} allServices={services} />
      </main>
      <Footer />
    </>
  );
}
