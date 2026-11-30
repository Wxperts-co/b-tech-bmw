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
import FinalCtaSection from "@/components/home/FinalCtaSection";
import Footer from "@/components/common/Footer";

export const metadata: Metadata = {
  title: {
    absolute:
      "Independent BMW Repair and Service in Sacramento, CA | Btech BMW",
  },
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <div className="relative min-h-screen w-full bg-black text-white scroll-smooth selection:bg-[#00c8ff] selection:text-black">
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
        <FinalCtaSection />
      </main>
      <Footer />
    </div>
  );
}
