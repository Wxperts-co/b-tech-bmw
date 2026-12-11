import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";

export default function ServiceAreaHomeSection() {
  return (
    <section
      id="service-area"
      className="w-full bg-white text-gray-900 py-14 sm:py-20 border-t border-gray-200"
    >
      <div className="w-full max-w-[1920px] mx-auto px-3 sm:px-8 md:px-12 lg:px-16 xl:px-[80px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Sacramento Location Visual + Automotive Image */}
          <div className="lg:col-span-6">
            <div className="relative rounded-3xl bg-[#f8fafc] border border-gray-200 p-4 sm:p-6 shadow-sm overflow-hidden">
              <a
                href="https://maps.app.goo.gl/PvAzj8jd2DfHoNi57"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#060d1b] text-white hover:text-[#00c8ff] transition-colors px-4 py-2 text-xs font-bold mb-4"
              >
                <MapPin className="w-4 h-4 text-[#00c8ff] shrink-0" />
                <span>7500 14th Ave #8, Sacramento, CA 95820</span>
              </a>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                <div className="sm:col-span-7 relative h-56 sm:h-64 rounded-2xl overflow-hidden bg-white">
                  <Image
                    src="/images/service-area-map.jpg"
                    alt="Sacramento California BMW service area map"
                    fill
                    sizes="(max-width: 640px) 100vw, 30vw"
                    className="object-contain"
                  />
                </div>
                <div className="sm:col-span-5 relative h-56 sm:h-64 rounded-2xl overflow-hidden bg-[#040812]">
                  <Image
                    src="/images/models/bmw-lineup.jpg"
                    alt="BMW lineup serviced in Sacramento"
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right: Exact Copy & CTA */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-1.5 mb-3" aria-hidden="true">
              <span className="w-2.5 h-4 bg-[#0072CE] -skew-x-[22deg]" />
              <span className="w-2.5 h-4 bg-[#002B7F] -skew-x-[22deg]" />
              <span className="w-2.5 h-4 bg-[#E30613] -skew-x-[22deg]" />
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black italic tracking-tight leading-[1.08] text-[#0d2240]">
              Sacramento BMW Service Worth Traveling For
            </h2>

            <div className="w-16 h-[3.5px] bg-[#E30613] mt-4 rounded-full" />

            <div className="mt-5 space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
              <p>
                Located on 14th Avenue in Sacramento, BTech BMW Service welcomes
                local drivers and BMW enthusiasts from farther afield.
              </p>
              <p>
                Our customers include vehicle owners from the Sacramento region,
                the San Francisco Bay Area, Arizona and Oregon who value
                specialized mechanical knowledge and long-term automotive care.
              </p>
            </div>

            <div className="mt-7">
              <Link
                href="/service-area"
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#0052b4] to-[#0088CE] hover:brightness-110 text-white text-sm font-bold shadow-md transition-all"
              >
                <span>Explore Our Service Area</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
