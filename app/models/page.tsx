import type { Metadata } from "next";
import Header from "@/components/common/Header";
import Breadcrum from "@/components/common/Breadcrum";
import BmwModelsSection from "@/components/home/BmwModelsSection";
import Footer from "@/components/common/Footer";
import JsonLd from "@/components/common/JsonLd";
import {
  getBreadcrumbSchema,
  getModelsItemListSchema,
  getWebPageSchema,
} from "@/lib/schema";
import { buildPageMetadata, STATIC_PAGE_SEO } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata(STATIC_PAGE_SEO.modelsHub);

export default function ModelsHubPage() {
  return (
    <>
      <JsonLd
        data={[
          getWebPageSchema({
            title: STATIC_PAGE_SEO.modelsHub.title,
            description: STATIC_PAGE_SEO.modelsHub.description,
            path: "/models",
            image: STATIC_PAGE_SEO.modelsHub.image,
            type: "CollectionPage",
          }),
          getModelsItemListSchema(),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "BMW Models", path: "/models" },
          ]),
        ]}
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

          <section className="w-full max-w-[1920px] mx-auto px-3 sm:px-8 md:px-12 lg:px-16 xl:px-[80px] pb-12">
            <div className="rounded-2xl bg-[#f8fafc] border border-gray-200/90 p-6 sm:p-10 shadow-sm">
              <div className="max-w-4xl">
                <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#005596]">
                  BMW Z3 | Z4
                </span>
                <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold italic tracking-tight text-gray-950">
                  BMW Roadsters
                </h2>
                <div className="mt-4 space-y-3 text-sm sm:text-base text-gray-600 leading-relaxed">
                  <p>
                    Whether enjoyed on weekends or driven regularly, BMW
                    roadsters benefit from maintenance that considers their
                    suspension, engine, transmission and convertible roof
                    configurations.
                  </p>
                  <p>
                    Contact our workshop to discuss your roadster&apos;s
                    specific requirements, including age-related repairs and
                    seasonal maintenance.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
