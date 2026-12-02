import type { Metadata } from "next";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import PrivacyPolicyContent from "@/components/inner-page/PrivacyPolicyContent";
import JsonLd from "@/components/common/JsonLd";
import { getBreadcrumbSchema, getWebPageSchema } from "@/lib/schema";
import { buildPageMetadata, STATIC_PAGE_SEO } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata(STATIC_PAGE_SEO.privacyPolicy);

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd
        data={[
          getWebPageSchema({
            title: STATIC_PAGE_SEO.privacyPolicy.title,
            description: STATIC_PAGE_SEO.privacyPolicy.description,
            path: "/privacy-policy",
            image: STATIC_PAGE_SEO.privacyPolicy.image,
          }),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Privacy Policy", path: "/privacy-policy" },
          ]),
        ]}
      />
      <Header />
      <main>
        <PrivacyPolicyContent />
      </main>
      <Footer />
    </>
  );
}
