import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface BmwModelShowcase {
  slug: string;
  title: string;
  description: string;
  image: string;
}

const bmwModels: BmwModelShowcase[] = [
  {
    slug: "bmw-m-series",
    title: "BMW M Series",
    description:
      "Performance-focused service for M2, M3, M4, M5 and M8 vehicles.",
    image: "/images/models/bmw-m-series.jpg",
  },
  {
    slug: "bmw-x-series",
    title: "BMW X Series",
    description:
      "Maintenance and mechanical repairs for BMW's versatile SUV lineup.",
    image: "/images/models/bmw-x-series.jpg",
  },
  {
    slug: "bmw-sedans",
    title: "BMW Sedans",
    description: "Comprehensive care for the 3 Series, 5 Series and 7 Series.",
    image: "/images/models/bmw-sedans.jpg",
  },
  {
    slug: "bmw-coupes-gran-coupes",
    title: "BMW Coupes and Gran Coupes",
    description:
      "Specialized servicing for distinctive BMW sports and luxury models.",
    image: "/images/models/bmw-coupes.jpg",
  },
  {
    slug: "classic-bmws",
    title: "Classic BMWs",
    description:
      "Mechanical maintenance and restoration-oriented repairs for the BMW 2002, E30, E36, E46 and other earlier generations.",
    image: "/images/models/bmw-classics.jpg",
  },
];

export default function BmwModelsSection() {
  return (
    <section
      id="models"
      className="relative w-full bg-white text-gray-900 py-14 sm:py-20 overflow-hidden border-t border-gray-200"
    >
      <div className="relative z-10 w-full max-w-[1920px] mx-auto px-3 sm:px-8 md:px-12 lg:px-16 xl:px-[80px]">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-10 sm:mb-12 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 mb-3" aria-hidden="true">
            <span className="w-2.5 h-4 bg-[#0072CE] -skew-x-[22deg]" />
            <span className="w-2.5 h-4 bg-[#002B7F] -skew-x-[22deg]" />
            <span className="w-2.5 h-4 bg-[#E30613] -skew-x-[22deg]" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-black italic tracking-tight leading-[1.08] text-[#0d2240]">
            Specialized Care Across BMW Generations
          </h2>

          <p className="mt-3 text-base sm:text-lg font-bold text-[#0072CE]">
            Every BMW model has its own personality. Its maintenance should
            reflect that.
          </p>

          <p className="mt-2.5 text-sm sm:text-base text-gray-600 leading-relaxed">
            Our workshop provides specialized automotive care across multiple
            BMW categories.
          </p>

          <div className="w-16 h-[3.5px] bg-[#E30613] mt-4 rounded-full" />
        </div>

        {/* 5 Distinct BMW Model Showcase Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5 sm:gap-6">
          {bmwModels.map((item, idx) => {
            const spanClass =
              idx < 2 ? "lg:col-span-3" : "lg:col-span-2";
            const heightClass =
              idx < 2 ? "h-64 sm:h-72 lg:h-80" : "h-60 sm:h-64 lg:h-72";

            return (
              <Link
                key={item.slug}
                href={`/models/${item.slug}`}
                className={`group relative overflow-hidden rounded-2xl border border-gray-200 hover:border-[#0072CE] bg-[#040812] shadow-lg hover:shadow-xl transition-all duration-300 ${spanClass} ${heightClass}`}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 40vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-[#030712]/45 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4">
                  <div>
                    <div className="w-10 h-[3px] flex mb-2.5 rounded-full overflow-hidden">
                      <span className="flex-1 bg-[#0088CE]" />
                      <span className="flex-1 bg-[#002B7F]" />
                      <span className="flex-1 bg-[#E30613]" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-black italic text-white group-hover:text-[#00c8ff] transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-gray-200 leading-relaxed max-w-md">
                      {item.description}
                    </p>
                  </div>

                  <ArrowRight className="w-5 h-5 text-[#00c8ff] shrink-0 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>

        {/* Section CTA */}
        <div className="mt-10 sm:mt-12 text-center">
          <Link
            href="/models/bmw-m-series"
            className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#0052b4] to-[#0088CE] hover:brightness-110 text-white text-sm font-bold shadow-lg transition-all"
          >
            <span>Find Your BMW Model</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
