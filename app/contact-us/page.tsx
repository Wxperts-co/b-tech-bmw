import type { Metadata } from "next";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import ContactUsContent from "@/components/inner-page/ContactUsContent";
import JsonLd from "@/components/common/JsonLd";
import { getBreadcrumbSchema, getContactPageSchema } from "@/lib/schema";
import { buildPageMetadata, STATIC_PAGE_SEO } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata(STATIC_PAGE_SEO.contact);

export default function ContactUsPage() {
  return (
    <>
      <JsonLd
        data={[
          getContactPageSchema(),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact Us", path: "/contact-us" },
          ]),
        ]}
      />
      <Header />
      <main>
        <ContactUsContent />
      </main>
      <Footer />
    </>
  );
}
