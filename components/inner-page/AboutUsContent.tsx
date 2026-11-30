import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  MessageSquare,
  SearchCheck,
  ShieldCheck,
  UserCheck,
  Wrench,
} from "lucide-react";
import Breadcrum from "@/components/common/Breadcrum";

function MStripes({ className = "" }: { className?: string }) {
  return (
    <div className={`inline-flex items-center gap-1 ${className}`} aria-hidden="true">
      <span className="w-2.5 h-3.5 bg-[#0070c0] -skew-x-[22deg] rounded-[1px]" />
      <span className="w-2.5 h-3.5 bg-[#00a3e0] -skew-x-[22deg] rounded-[1px]" />
      <span className="w-2.5 h-3.5 bg-[#e31e24] -skew-x-[22deg] rounded-[1px]" />
    </div>
  );
}

const approachBlocks = [
  {
    icon: SearchCheck,
    title: "Diagnose Before Replacing",
    description:
      "A warning light or unusual sound may indicate several possible issues. We focus on understanding the underlying concern before determining an appropriate repair.",
    borderClass: "border-b-[#0070c0]",
  },
  {
    icon: Wrench,
    title: "Respect the Vehicle's Engineering",
    description:
      "Every BMW has specific mechanical characteristics. Our service recommendations consider those requirements rather than applying identical solutions across different models.",
    borderClass: "border-b-[#e31e24]",
  },
  {
    icon: MessageSquare,
    title: "Communicate Clearly",
    description:
      "Vehicle owners deserve understandable explanations of recommended repairs, maintenance priorities and mechanical concerns.",
    borderClass: "border-b-[#003d73]",
  },
  {
    icon: ShieldCheck,
    title: "Think Beyond Today's Appointment",
    description:
      "We recognize the importance of preventive maintenance in supporting long-term vehicle condition and reducing avoidable mechanical deterioration.",
    borderClass: "border-b-[#00a3e0]",
  },
];

export default function AboutUsContent() {
  return (
    <>
      {/* SECTION 1 – ABOUT US HERO */}
      <Breadcrum
        title="Three Decades. Countless BMWs. One Enduring Passion."
        items={[{ label: "About Us" }]}
      />

      {/* SECTION 2 – THE STORY BEHIND BTECH BMW SERVICE (White, Image Left / Text Right) */}
      <section className="bg-white text-gray-900 py-14 sm:py-20">
        <div className="w-full max-w-[1920px] mx-auto px-3 sm:px-8 md:px-12 lg:px-16 xl:px-[80px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <div className="relative">
                <div
                  className="hidden sm:flex flex-col gap-1.5 absolute -right-2.5 top-6 bottom-6 w-2.5 z-0"
                  aria-hidden="true"
                >
                  <span className="flex-1 bg-[#0070c0] -skew-y-12 rounded-sm" />
                  <span className="flex-1 bg-[#e31e24] -skew-y-12 rounded-sm" />
                </div>
                <div className="relative z-10 overflow-hidden rounded-2xl shadow-[0_20px_50px_rgba(13,34,64,0.18)] border border-gray-200">
                  <Image
                    src="/images/about-page.jpg"
                    alt="Btech BMW Service workshop and technician"
                    width={800}
                    height={560}
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="flex items-center gap-2.5">
                <MStripes />
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold italic tracking-tight text-gray-950 leading-tight">
                  The Story Behind Btech BMW Service
                </h2>
              </div>
              <div className="w-14 h-1 bg-[#e31e24] mt-3 rounded-full" />

              <div className="mt-5 space-y-4 text-sm sm:text-base text-gray-600 leading-relaxed">
                <p>
                  Some careers begin with a carefully laid plan. Others begin
                  with an opportunity that turns into something much greater.
                </p>
                <p>
                  For Brian Ingram, the story behind Btech BMW Service began
                  more than 30 years ago with an opportunity to work on a 1974
                  BMW 2002.
                </p>
                <p>
                  At the time, Brian was working at a BMW recycling business,
                  gaining valuable exposure to the components, mechanical
                  systems and engineering that distinguish BMW automobiles. When
                  he was hired by the Sacramento workshop to restore the classic
                  2002, it marked the beginning of a professional journey that
                  would span decades.
                </p>
                <p>
                  One restoration project eventually became a career dedicated
                  to understanding BMW vehicles.
                </p>
                <p>
                  In April 2026, after years of working at the same facility,
                  Brian assumed ownership. Today, Btech BMW Service represents
                  the continuation of that journey, bringing together
                  established experience, specialized knowledge and a genuine
                  appreciation for the vehicles that started it all.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 – MEET BRIAN INGRAM (Light Gray, Text Left / Image Right) */}
      <section className="bg-[#f8fafc] text-gray-900 py-14 sm:py-20 border-t border-gray-200">
        <div className="w-full max-w-[1920px] mx-auto px-3 sm:px-8 md:px-12 lg:px-16 xl:px-[80px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7 order-2 lg:order-1">
              <div className="flex items-center gap-2.5">
                <MStripes />
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold italic tracking-tight text-gray-950 leading-tight">
                  Meet Brian Ingram
                </h2>
              </div>
              <p className="mt-2 text-base sm:text-lg font-bold text-[#005596]">
                Experience That Goes Beyond the Workshop Manual
              </p>
              <div className="w-14 h-1 bg-[#e31e24] mt-3 rounded-full" />

              <div className="mt-5 space-y-4 text-sm sm:text-base text-gray-600 leading-relaxed">
                <p>
                  Working with one automotive brand for more than three decades
                  offers a perspective that cannot be developed overnight.
                </p>
                <p>
                  Brian has experienced the evolution of BMW firsthand, from
                  traditionally engineered automobiles to modern vehicles
                  featuring sophisticated electronic systems, turbocharged
                  engines and advanced drivetrain technology.
                </p>
                <p>
                  Each generation has introduced new mechanical challenges and
                  opportunities to develop expertise.
                </p>
                <p>
                  His background in BMW recycling also provided an understanding
                  of vehicle components, their construction and how individual
                  systems function together.
                </p>
                <p>
                  Today, that practical experience continues to shape the way
                  Btech BMW Service approaches maintenance, diagnostics and
                  mechanical repair.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 order-1 lg:order-2">
              <div className="relative">
                <div
                  className="hidden sm:flex flex-col gap-1.5 absolute -right-2.5 top-6 bottom-6 w-2.5 z-0"
                  aria-hidden="true"
                >
                  <span className="flex-1 bg-[#0070c0] -skew-y-12 rounded-sm" />
                  <span className="flex-1 bg-[#e31e24] -skew-y-12 rounded-sm" />
                </div>
                <div className="relative z-10 overflow-hidden rounded-2xl shadow-[0_20px_50px_rgba(13,34,64,0.18)] border border-gray-200">
                  <Image
                    src="/images/about-brian.png"
                    alt="Brian Ingram, Owner of Btech BMW Service"
                    width={800}
                    height={1000}
                    className="w-full h-auto max-h-[480px] object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 – WHY BMW? BECAUSE SPECIALIZATION MATTERS. (Dark, Image Left / Text Right) */}
      <section className="bg-[#060d1b] text-white py-14 sm:py-20 border-t border-white/10">
        <div className="w-full max-w-[1920px] mx-auto px-3 sm:px-8 md:px-12 lg:px-16 xl:px-[80px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-2xl border border-white/15 shadow-[0_20px_55px_rgba(0,0,0,0.6)]">
                <Image
                  src="/images/about-engine-m.jpg"
                  alt="BMW M performance carbon-fiber engine cover"
                  width={800}
                  height={560}
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="flex items-center gap-2.5">
                <MStripes />
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold italic tracking-tight text-white leading-tight">
                  Why BMW? Because Specialization Matters.
                </h2>
              </div>
              <div className="w-14 h-1 bg-[#e31e24] mt-3 rounded-full" />

              <div className="mt-5 space-y-4 text-sm sm:text-base text-gray-200 leading-relaxed">
                <p>
                  BMW automobiles are engineered with a distinctive emphasis on
                  performance, handling and driver involvement.
                </p>
                <p>
                  However, beneath those recognizable characteristics lies
                  considerable variation between models and generations.
                </p>
                <p>
                  The mechanical requirements of a BMW E30 differ significantly
                  from those of a current-generation M4. Likewise, maintaining a
                  luxury X7 involves considerations that may not apply to an
                  earlier 3 Series.
                </p>
                <p>
                  By specializing in BMW automobiles, we concentrate our
                  knowledge, equipment and experience on understanding these
                  differences.
                </p>
                <p>
                  Our approach considers the model, production year, engine
                  configuration, mileage and condition of each vehicle.
                </p>
                <p>
                  We believe meaningful automotive care begins with understanding
                  what makes the vehicle different.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5 – A NEW CHAPTER BUILT ON ESTABLISHED EXPERIENCE (White, Text Left / Image Right) */}
      <section className="bg-white text-gray-900 py-14 sm:py-20 border-t border-gray-200">
        <div className="w-full max-w-[1920px] mx-auto px-3 sm:px-8 md:px-12 lg:px-16 xl:px-[80px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7 order-2 lg:order-1">
              <div className="flex items-center gap-2.5">
                <MStripes />
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold italic tracking-tight text-gray-950 leading-tight">
                  A New Chapter Built on Established Experience
                </h2>
              </div>
              <div className="w-14 h-1 bg-[#e31e24] mt-3 rounded-full" />

              <div className="mt-5 space-y-4 text-sm sm:text-base text-gray-600 leading-relaxed">
                <p>
                  Brian&apos;s transition into ownership in April 2026 marked a
                  new chapter for the Sacramento workshop.
                </p>
                <p>
                  Rather than beginning from scratch, Btech BMW Service builds
                  on years of practical automotive experience and familiarity
                  with the facility&apos;s BMW-focused operations.
                </p>
                <p>
                  Our objective is to continue providing specialized care while
                  responding to the changing needs of BMW owners.
                </p>
                <p>
                  New automotive technologies demand continuous learning, while
                  older vehicles require an appreciation for traditional
                  mechanical systems.
                </p>
                <p>Maintaining that balance remains central to our identity.</p>
              </div>
            </div>

            <div className="lg:col-span-5 order-1 lg:order-2">
              <div className="relative overflow-hidden rounded-2xl shadow-[0_20px_50px_rgba(13,34,64,0.16)] border border-gray-200">
                <Image
                  src="/images/about-cockpit.jpg"
                  alt="BMW sport steering wheel and digital instrument cluster"
                  width={800}
                  height={560}
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6 – OUR APPROACH TO BMW SERVICE (Light Gray, 4 Cards) */}
      <section className="bg-[#f8fafc] text-gray-900 py-14 sm:py-20 border-t border-gray-200">
        <div className="w-full max-w-[1920px] mx-auto px-3 sm:px-8 md:px-12 lg:px-16 xl:px-[80px]">
          <div className="text-center">
            <div className="inline-flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3">
              <MStripes className="shrink-0" />
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold italic tracking-tight text-gray-950">
                Our Approach to BMW Service
              </h2>
            </div>
            <div className="w-14 h-1 bg-[#e31e24] mx-auto mt-3 rounded-full" />
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {approachBlocks.map((block) => {
              const Icon = block.icon;
              return (
                <div
                  key={block.title}
                  className={`group bg-white rounded-2xl p-6 sm:p-7 border border-gray-200/90 border-b-4 ${block.borderClass} shadow-[0_12px_32px_rgba(13,34,64,0.07)] hover:shadow-[0_20px_44px_rgba(0,112,192,0.16)] hover:-translate-y-1 transition-all duration-300`}
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#0052b4] to-[#0088CE] text-white flex items-center justify-center shadow-md -skew-x-12">
                    <Icon className="w-6 h-6 skew-x-12" strokeWidth={1.75} />
                  </div>
                  <h3 className="mt-5 text-lg font-extrabold text-gray-950 leading-snug">
                    {block.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-gray-600 leading-relaxed">
                    {block.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 7 – QUALITY PARTS AND SPECIALIZED EQUIPMENT (Dark, Image Left / Text Right) */}
      <section className="bg-[#060d1b] text-white py-14 sm:py-20 border-t border-white/10">
        <div className="w-full max-w-[1920px] mx-auto px-3 sm:px-8 md:px-12 lg:px-16 xl:px-[80px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-2xl border border-white/15 shadow-[0_20px_55px_rgba(0,0,0,0.6)]">
                <Image
                  src="/images/service/bmw-diagnostics.jpg"
                  alt="BMW diagnostic equipment and quality replacement parts"
                  width={800}
                  height={560}
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="flex items-center gap-2.5">
                <MStripes />
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold italic tracking-tight text-white leading-tight">
                  Quality Parts and Specialized Equipment
                </h2>
              </div>
              <div className="w-14 h-1 bg-[#e31e24] mt-3 rounded-full" />

              <div className="mt-5 space-y-4 text-sm sm:text-base text-gray-200 leading-relaxed">
                <p>
                  Effective automotive repair depends on both the person
                  performing the work and the components used.
                </p>
                <p>
                  At Btech BMW Service, we prioritize OEM and high-quality
                  replacement parts suited to the vehicle&apos;s requirements.
                </p>
                <p>
                  Our BMW-focused diagnostic equipment supports the assessment
                  of mechanical and electronic concerns, particularly in
                  vehicles with increasingly interconnected operating systems.
                </p>
                <p>
                  Combining appropriate tools with practical experience allows
                  us to approach repairs with greater technical understanding.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8 – TRUSTED BEYOND SACRAMENTO (White, Text Left / Image Right) */}
      <section className="bg-white text-gray-900 py-14 sm:py-20 border-t border-gray-200">
        <div className="w-full max-w-[1920px] mx-auto px-3 sm:px-8 md:px-12 lg:px-16 xl:px-[80px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7 order-2 lg:order-1">
              <div className="flex items-center gap-2.5">
                <MStripes />
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold italic tracking-tight text-gray-950 leading-tight">
                  Trusted Beyond Sacramento
                </h2>
              </div>
              <div className="w-14 h-1 bg-[#e31e24] mt-3 rounded-full" />

              <div className="mt-5 space-y-4 text-sm sm:text-base text-gray-600 leading-relaxed">
                <p>
                  Over the years, our workshop has attracted BMW owners from
                  well beyond its immediate surroundings.
                </p>
                <p>
                  Customers travel from the Bay Area, Arizona and Oregon for
                  specialized automotive care, reflecting the importance many
                  enthusiasts place on established BMW experience.
                </p>
                <p>
                  Whether someone owns a classic restoration project or a
                  contemporary BMW for everyday transportation, we appreciate the
                  opportunity to support their ownership journey.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 order-1 lg:order-2">
              <div className="relative overflow-hidden rounded-2xl border border-gray-200 shadow-[0_20px_50px_rgba(13,34,64,0.14)]">
                <Image
                  src="/images/about-sacramento-bridge.jpg"
                  alt="Sacramento Tower Bridge and city skyline at sunset"
                  width={900}
                  height={560}
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9 – WHAT DRIVES US FORWARD (Light Gray, Image Left / Text Right) */}
      <section className="bg-[#f8fafc] text-gray-900 py-14 sm:py-20 border-t border-gray-200">
        <div className="w-full max-w-[1920px] mx-auto px-3 sm:px-8 md:px-12 lg:px-16 xl:px-[80px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <div className="relative">
                <div
                  className="hidden sm:flex flex-col gap-1.5 absolute -right-2.5 top-6 bottom-6 w-2.5 z-0"
                  aria-hidden="true"
                >
                  <span className="flex-1 bg-[#0070c0] -skew-y-12 rounded-sm" />
                  <span className="flex-1 bg-[#e31e24] -skew-y-12 rounded-sm" />
                </div>
                <div className="relative z-10 overflow-hidden rounded-2xl shadow-[0_20px_50px_rgba(13,34,64,0.18)] border border-gray-200">
                  <Image
                    src="/images/about-badge.jpg"
                    alt="Glossy black BMW body panel and emblem"
                    width={800}
                    height={560}
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="flex items-center gap-2.5">
                <MStripes />
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold italic tracking-tight text-gray-950 leading-tight">
                  What Drives Us Forward
                </h2>
              </div>
              <div className="w-14 h-1 bg-[#e31e24] mt-3 rounded-full" />

              <div className="mt-5 space-y-4 text-sm sm:text-base text-gray-600 leading-relaxed">
                <p>
                  The automotive industry will continue to change. New BMW
                  models will introduce unfamiliar technologies, and earlier
                  generations will become increasingly valued by enthusiasts.
                </p>
                <p>
                  Through these changes, our purpose remains consistent: to
                  provide specialized automotive care grounded in experience,
                  thoughtful workmanship and respect for BMW engineering.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10 – FINAL CTA (Dark, Text Left / Car Right) */}
      <section className="relative overflow-hidden bg-[#040812] text-white pt-14 sm:pt-20 pb-36 sm:pb-32 lg:pb-32">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <Image
            src="/images/service-section-bg-1.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-right opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#040812] via-[#040812]/90 to-[#040812]/25" />
        </div>

        <div className="relative z-10 w-full max-w-[1920px] mx-auto px-3 sm:px-8 md:px-12 lg:px-16 xl:px-[80px]">
          <div className="max-w-2xl">
            <MStripes className="mb-3" />
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold italic tracking-tight text-white">
              Become Part of Our Story
            </h2>
            <p className="mt-4 text-sm sm:text-base text-gray-200 leading-relaxed">
              Whether you have driven BMWs for decades or recently purchased
              your first one, we welcome the opportunity to understand your
              vehicle and help maintain what makes it special.
            </p>
            <p className="mt-3 text-sm sm:text-base font-bold text-[#00c8ff]">
              Btech BMW Service – Sacramento, California
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-gradient-to-r from-[#0078d4] to-[#00a3e0] hover:from-[#0066b2] hover:to-[#008ec4] text-white font-bold text-sm shadow-lg shadow-[#00a3e0]/25 transition-all"
              >
                <UserCheck className="w-4 h-4" />
                <span>Meet Your BMW Specialist</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/book-appointment"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-white/[0.08] hover:bg-white/[0.15] border border-white/25 text-white font-bold text-sm transition-all"
              >
                <Calendar className="w-4 h-4 text-[#00c8ff]" />
                <span>Schedule an Appointment</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
