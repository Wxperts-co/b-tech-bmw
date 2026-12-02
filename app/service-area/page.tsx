import type { Metadata } from "next";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import ServiceAreaContent from "@/components/inner-page/ServiceAreaContent";
import JsonLd from "@/components/common/JsonLd";
import {
  getBreadcrumbSchema,
  getFaqSchema,
  getServiceSchema,
  getWebPageSchema,
} from "@/lib/schema";
import { buildPageMetadata, SITE_URL, STATIC_PAGE_SEO } from "@/lib/seo";

const serviceAreaFaqs = [
  {
    question: "Where is Btech BMW Service located?",
    answer:
      "Our workshop is located at 7500 14th Ave #8, Sacramento, California.",
  },
  {
    question: "Do you welcome customers outside Sacramento?",
    answer:
      "Yes. Our customers include BMW owners from surrounding communities, the Bay Area, Arizona and Oregon.",
  },
  {
    question: "Do I need to schedule an appointment before visiting?",
    answer: "Yes. All workshop visits are arranged by appointment.",
  },
  {
    question: "Can I discuss a major repair before traveling?",
    answer:
      "Yes. Contact us with your BMW's model, year and mechanical concerns to discuss preliminary service requirements.",
  },
];

export const metadata: Metadata = buildPageMetadata(STATIC_PAGE_SEO.serviceArea);

export default function ServiceAreaPage() {
  return (
    <>
      <JsonLd
        data={[
          getWebPageSchema({
            title: STATIC_PAGE_SEO.serviceArea.title,
            description: STATIC_PAGE_SEO.serviceArea.description,
            path: "/service-area",
            image: STATIC_PAGE_SEO.serviceArea.image,
            mainEntityId: `${SITE_URL}/service-area#service`,
          }),
          getServiceSchema({
            name: "Regional BMW Service & Repair in Sacramento & Beyond",
            description: STATIC_PAGE_SEO.serviceArea.description,
            path: "/service-area",
            image: STATIC_PAGE_SEO.serviceArea.image,
            extendedArea: true,
          }),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Service Area", path: "/service-area" },
          ]),
          getFaqSchema(serviceAreaFaqs),
        ]}
      />
      <Header />
      <main>
        <ServiceAreaContent />
      </main>
      <Footer />
    </>
  );
}
