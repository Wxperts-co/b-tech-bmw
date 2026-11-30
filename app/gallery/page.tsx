import type { Metadata } from "next";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import GalleryContent from "@/components/inner-page/GalleryContent";
import JsonLd from "@/components/common/JsonLd";
import { getBreadcrumbSchema } from "@/lib/schema";
import { buildPageMetadata, STATIC_PAGE_SEO } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata(STATIC_PAGE_SEO.gallery);

export default function GalleryPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Gallery", path: "/gallery" },
        ])}
      />
      <Header />
      <main>
        <GalleryContent />
      </main>
      <Footer />
    </>
  );
}
