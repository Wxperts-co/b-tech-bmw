import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import ServiceDetailContent, {
  type ServiceItem,
} from "@/components/inner-page/ServiceDetailContent";
import servicesData from "@/data/services.json";
import { buildPageMetadata, SERVICE_SEO } from "@/lib/seo";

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
    title: seo?.title || `${service.title} | Btech BMW`,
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

  return (
    <>
      <Header />
      <main>
        <ServiceDetailContent service={service} allServices={services} />
      </main>
      <Footer />
    </>
  );
}
