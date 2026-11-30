import type { Metadata } from "next";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import ContactUsContent from "@/components/inner-page/ContactUsContent";
import { buildPageMetadata, STATIC_PAGE_SEO } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata(STATIC_PAGE_SEO.contact);

export default function ContactUsPage() {
  return (
    <>
      <Header />
      <main>
        <ContactUsContent />
      </main>
      <Footer />
    </>
  );
}
