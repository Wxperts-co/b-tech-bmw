import type { Metadata } from "next";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import AboutUsContent from "@/components/inner-page/AboutUsContent";
import JsonLd from "@/components/common/JsonLd";
import { getAboutPageSchemas, getBreadcrumbSchema } from "@/lib/schema";
import { buildPageMetadata, STATIC_PAGE_SEO } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata(STATIC_PAGE_SEO.about);

export default function AboutUsPage() {
  return (
    <>
      <JsonLd
        data={[
          ...getAboutPageSchemas(),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About Us", path: "/about-us" },
          ]),
        ]}
      />
      <Header />
      <main>
        <AboutUsContent />
      </main>
      <Footer />
    </>
  );
}
