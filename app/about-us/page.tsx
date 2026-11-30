import type { Metadata } from "next";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import AboutUsContent from "@/components/inner-page/AboutUsContent";
import { buildPageMetadata, STATIC_PAGE_SEO } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata(STATIC_PAGE_SEO.about);

export default function AboutUsPage() {
  return (
    <>
      <Header />
      <main>
        <AboutUsContent />
      </main>
      <Footer />
    </>
  );
}
