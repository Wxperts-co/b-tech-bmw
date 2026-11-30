import type { Metadata } from "next";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import ServiceAreaContent from "@/components/inner-page/ServiceAreaContent";
import { buildPageMetadata, STATIC_PAGE_SEO } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata(STATIC_PAGE_SEO.serviceArea);

export default function ServiceAreaPage() {
  return (
    <>
      <Header />
      <main>
        <ServiceAreaContent />
      </main>
      <Footer />
    </>
  );
}
