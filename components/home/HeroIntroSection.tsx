import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Wrench } from "lucide-react";

export default function HeroIntroSection() {
  return (
    <section className="relative w-full min-h-[400px] lg:h-[400px] flex items-center overflow-hidden bg-[#040812] text-white py-10 lg:py-0 border-t border-white/10">
      {/* Subtle Dark Studio Background with BMW M Ambient Glow */}
      <div className="absolute inset-0 pointer-events-none select-none z-0">
        <Image
          src="/images/service-section-bg-1.jpg"
          alt="BMW workshop studio lighting"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#040812]/95 via-[#040812]/85 to-[#040812]/90" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_80%_50%,rgba(0,136,206,0.12),transparent)]" />
      </div>

      {/* Top & Bottom Subtle Accent Lines */}
      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#00c8ff]/40 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none" />

      <div className="relative z-10 w-full max-w-[1920px] mx-auto px-3 sm:px-8 md:px-12 lg:px-16 xl:px-[80px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          {/* Left Column: Heading, Subheading & CTAs */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-1.5 mb-3" aria-hidden="true">
              <span className="w-2.5 h-3.5 bg-[#0088CE] -skew-x-[22deg] rounded-[1px]" />
              <span className="w-2.5 h-3.5 bg-[#002B7F] -skew-x-[22deg] rounded-[1px]" />
              <span className="w-2.5 h-3.5 bg-[#E30613] -skew-x-[22deg] rounded-[1px]" />
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-[38px] xl:text-[42px] font-black italic tracking-tight leading-[1.08] text-white">
              Your BMW Deserves a BMW Specialist
            </h1>

            <p className="mt-2.5 text-sm sm:text-base lg:text-[17px] font-bold text-[#00c8ff] leading-snug">
              Independent BMW Service, Repair and Maintenance in Sacramento,
              California
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link
                href="/book-appointment"
                className="group inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#0055d4] via-[#0077ff] to-[#00b4ff] text-white text-xs sm:text-sm font-bold tracking-wide border border-sky-300/40 shadow-lg shadow-[#0088CE]/25 hover:brightness-110 transition-all"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Your BMW Service</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                href="/#services"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/20 text-white text-xs sm:text-sm font-bold tracking-wide backdrop-blur-sm transition-all"
              >
                <Wrench className="w-4 h-4 text-[#00c8ff]" />
                <span>Explore Our Services</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Refined Dark Glass Editorial Card */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-white/[0.04] backdrop-blur-md border border-white/10 border-l-4 border-l-[#00c8ff] p-5 sm:p-6 lg:p-7 shadow-2xl space-y-3 text-xs sm:text-[13.5px] lg:text-[14.5px] text-gray-200 leading-relaxed">
              <p>
                There is a reason BMW owners remain loyal to the brand. The
                responsive handling, precise engineering and distinctive driving
                experience make every journey a little more rewarding. Keeping
                that experience intact requires someone who understands what
                goes on beneath the hood.
              </p>
              <p className="text-white font-semibold">
                At Btech BMW Service, BMWs are not simply one of the many
                automotive brands we work on. They are the reason we do what we
                do.
              </p>
              <p>
                With over three decades of specialized experience, we provide
                professional BMW maintenance, advanced diagnostics and
                mechanical repairs for vehicles spanning multiple generations.
                From a cherished BMW 2002 to a modern M Series, every vehicle
                receives attention suited to its engineering, condition and
                performance requirements.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
