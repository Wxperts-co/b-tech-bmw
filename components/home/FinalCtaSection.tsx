import Link from "next/link";
import { ArrowRight, Calendar, MapPin, Phone } from "lucide-react";

export default function FinalCtaSection() {
  return (
    <section
      id="schedule"
      className="relative w-full overflow-hidden bg-white text-gray-900 pt-14 sm:pt-20 pb-36 sm:pb-32 lg:pb-32 border-t border-gray-200"
    >
      {/* Subtle Ambient Blue Highlight */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(0,114,206,0.08),transparent)]" />

      <div className="relative z-10 w-full max-w-[1920px] mx-auto px-3 sm:px-8 md:px-12 lg:px-16 xl:px-[80px]">
        <div className="relative max-w-4xl mx-auto rounded-3xl bg-[#f8fafc] border border-gray-200/90 shadow-[0_20px_50px_rgba(13,34,64,0.08)] px-6 sm:px-12 py-10 sm:py-14 text-center overflow-hidden">
          {/* BMW M-Sport Top Accent Bar */}
          <div className="absolute top-0 inset-x-0 h-1.5 flex" aria-hidden="true">
            <span className="flex-1 bg-[#0088CE]" />
            <span className="flex-1 bg-[#002B7F]" />
            <span className="flex-1 bg-[#E30613]" />
          </div>

          <div className="inline-flex items-center justify-center gap-1.5 mb-3" aria-hidden="true">
            <span className="w-2.5 h-4 bg-[#0072CE] -skew-x-[22deg]" />
            <span className="w-2.5 h-4 bg-[#002B7F] -skew-x-[22deg]" />
            <span className="w-2.5 h-4 bg-[#E30613] -skew-x-[22deg]" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-black italic tracking-tight leading-[1.08] text-[#0d2240]">
            Give Your BMW the Care It Was Engineered For
          </h2>

          <div className="w-16 h-[3.5px] bg-[#E30613] mx-auto mt-4 rounded-full" />

          <p className="mt-5 text-sm sm:text-base text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Whether your vehicle requires routine servicing or attention to a
            complex mechanical issue, BTech BMW Service is ready to assist.
          </p>

          {/* Centered Contact Capsules */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-xs sm:text-sm font-bold text-[#0d2240]">
            <a
              href="tel:9169558735"
              className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white border border-gray-200 hover:border-[#0072CE] shadow-sm hover:text-[#0072CE] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#0072CE] shrink-0" />
              <span>Call: (916) 955-8735</span>
            </a>

            <a
              href="https://maps.app.goo.gl/PvAzj8jd2DfHoNi57"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white border border-gray-200 hover:border-[#0072CE] shadow-sm hover:text-[#0072CE] transition-colors"
            >
              <MapPin className="w-4 h-4 text-[#0072CE] shrink-0" />
              <span>Visit: 7500 14th Ave #8, Sacramento, CA 95820</span>
            </a>
          </div>

          <div className="mt-8">
            <Link
              href="/book-appointment"
              className="group inline-flex items-center gap-2.5 px-8 py-4 rounded-xl bg-gradient-to-r from-[#0052b4] to-[#0088CE] hover:brightness-110 text-white text-sm font-bold tracking-wide shadow-lg shadow-[#0072CE]/25 transition-all"
            >
              <Calendar className="w-4 h-4" />
              <span>Schedule Your BMW Appointment</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
