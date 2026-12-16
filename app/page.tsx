import type { Metadata } from "next";
import Header from "@/components/common/Header";
import HeroSection from "@/components/home/HeroSection";
import HeroIntroSection from "@/components/home/HeroIntroSection";
import AboutSection from "@/components/home/AboutSection";
import ServiceSection from "@/components/home/ServiceSection";
import BmwModelsSection from "@/components/home/BmwModelsSection";
import WhyChooseSection from "@/components/home/WhyChooseSection";
import ServiceAreaHomeSection from "@/components/home/ServiceAreaHomeSection";
import FaqSection from "@/components/home/FaqSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import FinalCtaSection from "@/components/home/FinalCtaSection";
import Footer from "@/components/common/Footer";
import JsonLd from "@/components/common/JsonLd";
import {
  getFaqSchema,
  getServicesItemListSchema,
  getWebPageSchema,
} from "@/lib/schema";
import { buildPageMetadata, STATIC_PAGE_SEO } from "@/lib/seo";

const homeFaqs = [
  {
    question: "Is BTech BMW Service an independent BMW repair shop?",
    answer:
      "Yes. We specialize in independent BMW maintenance, diagnostics and mechanical repairs.",
  },
  {
    question: "Do you work on classic BMW vehicles?",
    answer:
      "Yes. Our experience includes earlier models such as the BMW 2002, E30, E36 and E46.",
  },
  {
    question: "Can you diagnose BMW dashboard warning lights?",
    answer:
      "Yes. We use specialized diagnostic equipment to investigate warning lights and vehicle performance concerns.",
  },
  {
    question: "Do I need an appointment?",
    answer: "Yes. Our workshop operates by appointment, Monday through Friday.",
  },
];

export const metadata: Metadata = buildPageMetadata(STATIC_PAGE_SEO.home);

export default function Home() {
  return (
    <div className="relative min-h-screen w-full bg-black text-white scroll-smooth selection:bg-[#00c8ff] selection:text-black">
      <JsonLd
        data={[
          getWebPageSchema({
            title: STATIC_PAGE_SEO.home.title,
            description: STATIC_PAGE_SEO.home.description,
            path: "/",
            image: STATIC_PAGE_SEO.home.image,
          }),
          getServicesItemListSchema(),
          getFaqSchema(homeFaqs),
        ]}
      />
      <Header />
      <main className="relative w-full">
        {/* Full-viewport Hero Section with background video and service slider */}
        <div className="relative h-screen min-h-[700px] w-full overflow-hidden">
          <HeroSection />
        </div>

        <HeroIntroSection />
        <AboutSection />
        <ServiceSection />
        <BmwModelsSection />
        <WhyChooseSection />
        <ServiceAreaHomeSection />
        <FaqSection />
        <TestimonialsSection />
        <FinalCtaSection />
      </main>
      <Footer />
    </div>
  );
}
