import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative w-full bg-white text-gray-900 py-14 sm:py-20 overflow-hidden border-t border-gray-200"
    >
      <div className="absolute inset-0 w-full h-full pointer-events-none select-none z-0">
        <Image
          src="/images/about-bg.jpg"
          alt="Btech BMW Service Sacramento workshop background"
          fill
          sizes="100vw"
          className="object-cover object-center w-full h-full opacity-90"
        />
      </div>

      <div className="relative z-10 w-full max-w-[1920px] mx-auto px-3 sm:px-8 md:px-12 lg:px-16 xl:px-[80px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="inline-flex items-center gap-1.5 mb-3" aria-hidden="true">
              <span className="w-2.5 h-5 bg-[#0072CE] -skew-x-[22deg]" />
              <span className="w-2.5 h-5 bg-[#002B7F] -skew-x-[22deg]" />
              <span className="w-2.5 h-5 bg-[#E30613] -skew-x-[22deg]" />
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-black italic tracking-tight leading-[1.08] text-[#0d2240]">
              Three Decades of Knowing BMW Inside and Out
            </h2>

            <div className="w-24 h-[3.5px] bg-[#E30613] mt-4 rounded-full" />

            <div className="border-l-[3px] border-[#0070c9] pl-4 mt-6 space-y-4 text-sm sm:text-[15.5px] text-[#1e293b] font-medium leading-relaxed">
              <p>
                Our story began with a classic 1974 BMW 2002 and a technician
                whose appreciation for the brand would develop into a lifelong
                profession.
              </p>
              <p>
                Brian Ingram, owner of Btech BMW Service, brings more than 30
                years of hands-on BMW experience to the Sacramento workshop.
                Having worked at the facility for decades before assuming
                ownership in April 2026, Brian continues to build on its
                established BMW expertise.
              </p>
              <p>
                Today, we welcome customers from Sacramento, the Bay Area and
                even neighboring states who appreciate the value of working with
                a dedicated BMW specialist.
              </p>
            </div>

            <div className="mt-7">
              <Link
                href="/about-us"
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#0052b4] to-[#0088CE] hover:brightness-110 text-white text-sm font-bold shadow-md transition-all"
              >
                <span>Discover Our Story</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Right Workshop Graphic */}
          <div className="lg:col-span-7 relative w-full flex items-center justify-center lg:justify-end">
            <div className="relative w-full">
              <Image
                src="/images/about-right.png"
                alt="Btech BMW Service workshop and technician"
                width={1593}
                height={987}
                priority
                className="w-full h-auto object-contain drop-shadow-[0_14px_32px_rgba(0,0,0,0.16)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
