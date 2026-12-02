import type { Metadata } from "next";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import GalleryContent from "@/components/inner-page/GalleryContent";
import JsonLd from "@/components/common/JsonLd";
import { getBreadcrumbSchema, getGalleryPageSchema } from "@/lib/schema";
import { buildPageMetadata, STATIC_PAGE_SEO } from "@/lib/seo";

const gallerySchemaImages = [
  { src: "/images/gallery/1.jpg", alt: "BMW M Twin-Turbo Engine Bay Service" },
  { src: "/images/gallery/2.jpg", alt: "BMW M Cross-Drilled Brake Rotor and Caliper" },
  { src: "/images/gallery/3.jpg", alt: "BMW Synthetic Oil Change Service" },
  { src: "/images/gallery/4.jpg", alt: "BMW Factory Computer Diagnostics" },
  { src: "/images/gallery/5.jpg", alt: "BMW Performance Coilover Suspension Repair" },
  { src: "/images/gallery/6.jpg", alt: "BMW Transmission Gear Assembly Overhaul" },
  { src: "/images/gallery/7.jpg", alt: "BMW M Carbon Performance Exhaust System" },
  { src: "/images/gallery/8.jpg", alt: "BMW Vehicle Inspection on Hydraulic Lift" },
];

export const metadata: Metadata = buildPageMetadata(STATIC_PAGE_SEO.gallery);

export default function GalleryPage() {
  return (
    <>
      <JsonLd
        data={[
          getGalleryPageSchema(gallerySchemaImages),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Gallery", path: "/gallery" },
          ]),
        ]}
      />
      <Header />
      <main>
        <GalleryContent />
      </main>
      <Footer />
    </>
  );
}
