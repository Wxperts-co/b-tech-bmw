import type { Metadata } from "next";
import Header from "@/components/common/Header";
import Breadcrum from "@/components/common/Breadcrum";
import ServiceSection from "@/components/home/ServiceSection";
import Footer from "@/components/common/Footer";
import JsonLd from "@/components/common/JsonLd";
import {
  getBreadcrumbSchema,
  getServicesItemListSchema,
  getWebPageSchema,
} from "@/lib/schema";
import { buildPageMetadata, STATIC_PAGE_SEO } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata(STATIC_PAGE_SEO.servicesHub);

export default function ServicesHubPage() {
  return (
    <>
      <JsonLd
        data={[
          getWebPageSchema({
            title: STATIC_PAGE_SEO.servicesHub.title,
            description: STATIC_PAGE_SEO.servicesHub.description,
            path: "/services",
            image: STATIC_PAGE_SEO.servicesHub.image,
            type: "CollectionPage",
          }),
          getServicesItemListSchema(),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ]),
        ]}
      />
      <Header />
      <main>
        <Breadcrum
          title="Comprehensive BMW Repair and Maintenance Services"
          description="Specialized Equipment. Experienced Technicians. Model-Specific Care."
          items={[{ label: "Services" }]}
        />
        <div className="bg-[#030914] pb-24 sm:pb-20">
          <ServiceSection />
        </div>
      </main>
      <Footer />
    </>
  );
}
