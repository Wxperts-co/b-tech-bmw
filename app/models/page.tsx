import type { Metadata } from "next";
import Header from "@/components/common/Header";
import Breadcrum from "@/components/common/Breadcrum";
import BmwModelsSection from "@/components/home/BmwModelsSection";
import Footer from "@/components/common/Footer";
import JsonLd from "@/components/common/JsonLd";
import { getBreadcrumbSchema } from "@/lib/schema";
import { buildPageMetadata, STATIC_PAGE_SEO } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata(STATIC_PAGE_SEO.modelsHub);

export default function ModelsHubPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "BMW Models", path: "/models" },
        ])}
      />
      <Header />
      <main>
        <Breadcrum
          title="Every BMW Generation. Specialized Automotive Care."
          description="From Timeless Classics to Modern Performance Machines"
          items={[{ label: "BMW Models" }]}
        />
        <div className="bg-white pb-24 sm:pb-20">
          <BmwModelsSection />
        </div>
      </main>
      <Footer />
    </>
  );
}
