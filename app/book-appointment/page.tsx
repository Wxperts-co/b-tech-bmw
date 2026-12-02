import type { Metadata } from "next";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import BookAppointmentContent from "@/components/inner-page/BookAppointmentContent";
import JsonLd from "@/components/common/JsonLd";
import {
  getBookAppointmentPageSchema,
  getBreadcrumbSchema,
} from "@/lib/schema";
import { buildPageMetadata, STATIC_PAGE_SEO } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata(STATIC_PAGE_SEO.book);

export default function BookAppointmentPage() {
  return (
    <>
      <JsonLd
        data={[
          getBookAppointmentPageSchema(),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Book an Appointment", path: "/book-appointment" },
          ]),
        ]}
      />
      <Header />
      <main>
        <BookAppointmentContent />
      </main>
      <Footer />
    </>
  );
}
