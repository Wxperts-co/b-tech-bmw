import type { Metadata } from "next";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import BookAppointmentContent from "@/components/inner-page/BookAppointmentContent";
import { buildPageMetadata, STATIC_PAGE_SEO } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata(STATIC_PAGE_SEO.book);

export default function BookAppointmentPage() {
  return (
    <>
      <Header />
      <main>
        <BookAppointmentContent />
      </main>
      <Footer />
    </>
  );
}
