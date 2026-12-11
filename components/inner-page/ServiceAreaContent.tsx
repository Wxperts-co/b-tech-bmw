import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Calendar,
  Car,
  Clock,
  Mail,
  MapPin,
  Navigation,
  Phone,
  Wrench,
} from "lucide-react";
import Breadcrum from "@/components/common/Breadcrum";

const regionalCities = [
  {
    title: "BMW Service in Sacramento",
    paragraphs: [
      "From daily commuting to weekend drives, Sacramento BMW owners rely on their vehicles for diverse transportation needs.",
      "We provide preventive maintenance, mechanical diagnostics and comprehensive repairs to address the demands of regular vehicle operation.",
    ],
  },
  {
    title: "BMW Repair Near Elk Grove",
    paragraphs: [
      "Elk Grove residents seeking an independent BMW specialist can visit our Sacramento workshop for scheduled maintenance and complex mechanical repairs.",
      "We work across numerous BMW generations, from family-oriented X Series vehicles to performance-focused M models.",
    ],
  },
  {
    title: "BMW Service Near Rancho Cordova",
    paragraphs: [
      "Our workshop welcomes Rancho Cordova BMW owners requiring professional diagnostics, engine servicing, brake replacement and general maintenance.",
      "Contact us to discuss your vehicle's concerns before arranging an appointment.",
    ],
  },
  {
    title: "BMW Repair Near Folsom",
    paragraphs: [
      "For Folsom drivers who appreciate BMW's distinctive engineering, specialized maintenance can support long-term vehicle condition.",
      "We offer comprehensive repair capabilities, including transmission services, cooling system repairs and electrical diagnostics.",
    ],
  },
  {
    title: "BMW Maintenance Near Roseville",
    paragraphs: [
      "BMW owners traveling from Roseville can access specialized mechanical experience at our Sacramento location.",
      "Whether your vehicle requires preventive maintenance or attention to a developing automotive concern, our workshop is available by appointment.",
    ],
  },
  {
    title: "BMW Repair Near Citrus Heights",
    paragraphs: [
      "We welcome Citrus Heights residents seeking an alternative to general automotive facilities and traditional dealership servicing.",
      "Our BMW-focused approach considers your vehicle's specific model, configuration and mechanical condition.",
    ],
  },
  {
    title: "BMW Service Near Carmichael",
    paragraphs: [
      "Our Sacramento workshop provides Carmichael BMW owners with access to routine servicing, advanced diagnostics and extensive mechanical repair capabilities.",
      "Get in touch to discuss your vehicle's maintenance requirements.",
    ],
  },
];

const serviceAreaFaqs = [
  {
    question: "Where is BTech BMW Service located?",
    answer:
      "Our workshop is located at 7500 14th Ave #8, Sacramento, California.",
  },
  {
    question: "Do you welcome customers outside Sacramento?",
    answer:
      "Yes. Our customers include BMW owners from surrounding communities, the Bay Area, Arizona and Oregon.",
  },
  {
    question: "Do I need to schedule an appointment before visiting?",
    answer: "Yes. All workshop visits are arranged by appointment.",
  },
  {
    question: "Can I discuss a major repair before traveling?",
    answer:
      "Yes. Contact us with your BMW's model, year and mechanical concerns to discuss preliminary service requirements.",
  },
];

function MStripes({ className = "" }: { className?: string }) {
  return (
    <div className={`inline-flex items-center gap-1 ${className}`} aria-hidden="true">
      <span className="w-2.5 h-3.5 bg-[#0070c0] -skew-x-[22deg] rounded-[1px]" />
      <span className="w-2.5 h-3.5 bg-[#00a3e0] -skew-x-[22deg] rounded-[1px]" />
      <span className="w-2.5 h-3.5 bg-[#e31e24] -skew-x-[22deg] rounded-[1px]" />
    </div>
  );
}

export default function ServiceAreaContent() {
  return (
    <>
      {/* 1. Shared Dark Breadcrumb Banner (/images/breadcrumb-bg.jpg) */}
      <Breadcrum
        title="Specialized BMW Service in Sacramento and Beyond."
        description="Trusted BMW Expertise Worth the Journey"
        items={[{ label: "Service Area" }]}
      />

      {/* 2. White Map & Sacramento Service Center Section */}
      <section className="bg-white text-gray-900 py-14 sm:py-20">
        <div className="w-full max-w-[1920px] mx-auto px-3 sm:px-8 md:px-12 lg:px-16 xl:px-[80px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left 3D Isometric Sacramento Map */}
            <div className="lg:col-span-6 relative">
              <div className="relative mx-auto max-w-2xl">
                <Image
                  src="/images/service-area-page.png"
                  alt="3D map of Greater Sacramento service area"
                  width={900}
                  height={700}
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>

            {/* Right Service Center Intro + Workshop Information */}
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2.5">
                <MStripes />
                <span className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.18em] text-[#005596]">
                  Trusted BMW Expertise Worth the Journey
                </span>
              </div>

              <h2 className="mt-2.5 text-2xl sm:text-3xl lg:text-4xl font-extrabold italic tracking-tight text-gray-950 leading-tight">
                Our Sacramento BMW Service Center
              </h2>
              <div className="w-14 h-1 bg-[#e31e24] mt-3 rounded-full" />

              <div className="mt-4 space-y-3 text-sm sm:text-base text-gray-600 leading-relaxed">
                <p>
                  Finding an automotive workshop that understands the individual
                  requirements of your BMW can make a significant difference to
                  your ownership experience.
                </p>
                <p>
                  At BTech BMW Service, our exclusive BMW focus and more than 30
                  years of specialized experience attract vehicle owners from
                  Sacramento and well beyond the surrounding region.
                </p>
                <p>
                  Our workshop provides routine maintenance, advanced
                  diagnostics, mechanical repairs and extensive overhaul
                  services for classic and contemporary BMW automobiles.
                </p>
                <p>
                  Whether you live nearby or are considering traveling from
                  another city for specialized BMW care, we welcome the
                  opportunity to assist.
                </p>
                <p>
                  Located on 14th Avenue in Sacramento, our independent workshop
                  serves as a destination for BMW owners seeking focused
                  automotive expertise.
                </p>
                <p>
                  We work with performance vehicles, luxury sedans, SUVs, coupes
                  and classic BMW automobiles.
                </p>
              </div>

              <div className="mt-5">
                <Link
                  href="/book-appointment"
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-gradient-to-r from-[#0052b4] to-[#0088CE] hover:brightness-110 text-white font-bold text-sm shadow-md transition-all"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Schedule Your BMW Service</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Workshop Information Card */}
              <div className="mt-6 rounded-2xl border border-gray-200 bg-[#f8fafc] p-5 sm:p-6 shadow-sm">
                <div className="flex items-center gap-2.5 mb-4">
                  <Building2 className="w-5 h-5 text-[#0070c0] shrink-0" />
                  <h3 className="text-base sm:text-lg font-extrabold text-gray-950">
                    Workshop Information
                  </h3>
                </div>

                <div className="space-y-2.5 text-xs sm:text-sm text-gray-700">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#0070c0] shrink-0 mt-0.5" />
                    <span>
                      <strong>Address:</strong>{" "}
                      <a
                        href="https://maps.app.goo.gl/PvAzj8jd2DfHoNi57"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#005596] hover:underline"
                      >
                        7500 14th Ave #8, Sacramento, CA 95820
                      </a>
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-[#0070c0] shrink-0" />
                    <span>
                      <strong>Phone:</strong>{" "}
                      <a
                        href="tel:9169558735"
                        className="font-bold text-[#005596] hover:underline"
                      >
                        (916) 955-8735
                      </a>
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Mail className="w-4 h-4 text-[#0070c0] shrink-0" />
                    <span>
                      <strong>Email:</strong>{" "}
                      <a
                        href="mailto:btechbmwservice@gmail.com"
                        className="font-semibold text-[#005596] hover:underline"
                      >
                        btechbmwservice@gmail.com
                      </a>
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-[#0070c0] shrink-0" />
                    <span>
                      <strong>Business Hours:</strong> Monday–Friday, 6:00
                      AM–1:00 PM
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Calendar className="w-4 h-4 text-[#0070c0] shrink-0" />
                    <span>
                      <strong>Service Availability:</strong> By appointment only
                    </span>
                  </div>
                </div>

                <div className="mt-4">
                  <a
                    href="https://maps.app.goo.gl/PvAzj8jd2DfHoNi57"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#060d1b] hover:bg-[#0d1a33] text-white text-xs font-bold transition-colors"
                  >
                    <Navigation className="w-3.5 h-3.5 text-[#00c8ff]" />
                    <span>Get Directions</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Item Feature Strip */}
          <div className="mt-12 rounded-2xl bg-[#f8fafc] border border-gray-200/80 px-6 py-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 shadow-sm">
            <div className="flex items-center gap-3.5 lg:border-r lg:border-gray-200 lg:pr-4">
              <Car className="w-8 h-8 text-[#0070c0] shrink-0" strokeWidth={1.75} />
              <div>
                <p className="text-sm font-extrabold text-gray-950 leading-tight">
                  Convenient
                </p>
                <p className="text-xs text-gray-600 mt-0.5">
                  Sacramento Location
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 lg:border-r lg:border-gray-200 lg:pr-4">
              <Wrench className="w-8 h-8 text-[#0070c0] shrink-0" strokeWidth={1.75} />
              <div>
                <p className="text-sm font-extrabold text-gray-950 leading-tight">
                  BMW Specialists
                </p>
                <p className="text-xs text-gray-600 mt-0.5">for All Models</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 lg:border-r lg:border-gray-200 lg:pr-4">
              <MapPin className="w-8 h-8 text-[#0070c0] shrink-0" strokeWidth={1.75} />
              <div>
                <p className="text-sm font-extrabold text-gray-950 leading-tight">
                  Serving the
                </p>
                <p className="text-xs text-gray-600 mt-0.5">
                  Greater Sacramento Area
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <Calendar className="w-8 h-8 text-[#0070c0] shrink-0" strokeWidth={1.75} />
              <div>
                <p className="text-sm font-extrabold text-gray-950 leading-tight">
                  By Appointment Only
                </p>
                <p className="text-xs text-gray-600 mt-0.5">
                  Mon–Fri: 6 AM – 1 PM
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. BMW Repair Across the Greater Sacramento Region */}
      <section className="bg-[#f8fafc] text-gray-900 py-14 sm:py-20 border-t border-gray-200">
        <div className="w-full max-w-[1920px] mx-auto px-3 sm:px-8 md:px-12 lg:px-16 xl:px-[80px]">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3">
              <MStripes className="shrink-0" />
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold italic tracking-tight text-gray-950">
                BMW Repair Across the Greater Sacramento Region
              </h2>
            </div>
            <div className="w-14 h-1 bg-[#e31e24] mx-auto mt-3 rounded-full" />
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {regionalCities.map((city) => (
              <div
                key={city.title}
                className="bg-white rounded-2xl p-6 border border-gray-200/90 border-b-4 border-b-[#0070c0] shadow-sm"
              >
                <h3 className="text-lg font-extrabold text-gray-950">
                  {city.title}
                </h3>
                <div className="mt-3 space-y-2.5 text-sm text-gray-600 leading-relaxed">
                  {city.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </div>
            ))}

            {/* Additional Communities We Welcome */}
            <div className="md:col-span-2 lg:col-span-2 bg-white rounded-2xl p-6 sm:p-8 border border-gray-200/90 border-b-4 border-b-[#e31e24] shadow-sm flex flex-col justify-center">
              <h3 className="text-lg sm:text-xl font-extrabold text-gray-950">
                Additional Communities We Welcome
              </h3>
              <p className="mt-3 text-sm sm:text-base text-gray-600 leading-relaxed">
                BMW owners from throughout the Sacramento metropolitan region
                are welcome to schedule appointments, including those traveling
                from West Sacramento, Fair Oaks, Orangevale, Arden-Arcade, North
                Highlands, Antelope and Gold River.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Bay Area & Arizona / Oregon Long-Distance Customers */}
      <section className="bg-[#060d1b] text-white py-14 sm:py-20 border-t border-white/10">
        <div className="w-full max-w-[1920px] mx-auto px-3 sm:px-8 md:px-12 lg:px-16 xl:px-[80px]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Bay Area */}
            <div className="rounded-2xl bg-white/[0.04] border border-white/15 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <MStripes className="mb-3" />
                <h2 className="text-2xl sm:text-3xl font-extrabold italic tracking-tight text-white">
                  BMW Specialists Serving Bay Area Customers
                </h2>
                <div className="w-14 h-1 bg-[#e31e24] mt-3 rounded-full" />
                <div className="mt-4 space-y-3 text-sm sm:text-base text-gray-200 leading-relaxed">
                  <p>
                    For some BMW owners, finding the right specialist is more
                    important than finding the closest repair shop.
                  </p>
                  <p>
                    Our established BMW expertise has attracted customers from
                    the San Francisco Bay Area who value experience with both
                    classic and contemporary automobiles.
                  </p>
                  <p>
                    Customers traveling from the Bay Area are encouraged to
                    contact us in advance to discuss vehicle concerns,
                    anticipated service requirements and appointment
                    availability.
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <Link
                  href="/book-appointment"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-gradient-to-r from-[#0078d4] to-[#00a3e0] hover:brightness-110 text-white font-bold text-sm transition-all"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Plan Your BMW Service Visit</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Arizona & Oregon */}
            <div className="rounded-2xl bg-white/[0.04] border border-white/15 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <MStripes className="mb-3" />
                <h2 className="text-2xl sm:text-3xl font-extrabold italic tracking-tight text-white">
                  Welcoming BMW Enthusiasts From Arizona and Oregon
                </h2>
                <div className="w-14 h-1 bg-[#e31e24] mt-3 rounded-full" />
                <div className="mt-4 space-y-3 text-sm sm:text-base text-gray-200 leading-relaxed">
                  <p>
                    BTech BMW Service has also developed relationships with BMW
                    owners traveling from outside California, including Arizona
                    and Oregon.
                  </p>
                  <p>
                    Our experience with earlier BMW generations and complex
                    mechanical repairs makes our workshop a destination for
                    enthusiasts seeking specialized automotive knowledge.
                  </p>
                  <p>
                    For interstate customers, advance communication is
                    particularly important. We recommend discussing your
                    vehicle&apos;s condition, service expectations and
                    transportation arrangements before traveling.
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <Link
                  href="/contact-us"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white/[0.08] hover:bg-white/[0.15] border border-white/25 text-white font-bold text-sm transition-all"
                >
                  <span>Discuss Your Long-Distance Service Requirements</span>
                  <ArrowRight className="w-4 h-4 text-[#00c8ff]" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Why Travel & Frequently Asked Questions */}
      <section className="bg-white text-gray-900 py-14 sm:py-20 border-t border-gray-200">
        <div className="w-full max-w-[1920px] mx-auto px-3 sm:px-8 md:px-12 lg:px-16 xl:px-[80px]">
          <div className="rounded-2xl bg-[#f8fafc] border border-gray-200/90 p-6 sm:p-10 shadow-sm max-w-5xl">
            <MStripes className="mb-3" />
            <h2 className="text-2xl sm:text-3xl font-extrabold italic tracking-tight text-gray-950">
              Why Travel to a Dedicated BMW Specialist?
            </h2>
            <div className="w-14 h-1 bg-[#e31e24] mt-3 rounded-full" />
            <div className="mt-4 space-y-3 text-sm sm:text-base text-gray-600 leading-relaxed">
              <p>
                Working with a BMW-focused workshop offers advantages that
                extend beyond routine maintenance.
              </p>
              <p>
                Our experience spans different engine designs, transmission
                configurations, electronic technologies and traditional
                mechanical systems.
              </p>
              <p>
                This knowledge is particularly valuable when addressing unusual
                mechanical concerns, maintaining older automobiles or performing
                extensive repairs.
              </p>
              <p>
                We also prioritize transparent service recommendations and
                appropriate replacement parts, helping owners make informed
                decisions about their vehicles.
              </p>
            </div>
          </div>

          <div className="mt-14">
            <div className="text-center">
              <div className="inline-flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3">
                <MStripes className="shrink-0" />
                <h2 className="text-2xl sm:text-3xl font-extrabold italic tracking-tight text-gray-950">
                  Frequently Asked Questions
                </h2>
              </div>
              <div className="w-14 h-1 bg-[#e31e24] mx-auto mt-3 rounded-full" />
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
              {serviceAreaFaqs.map((faq) => (
                <div
                  key={faq.question}
                  className="bg-[#f8fafc] rounded-xl p-6 border border-gray-200/80 shadow-sm"
                >
                  <h3 className="text-base sm:text-lg font-extrabold text-gray-950">
                    {faq.question}
                  </h3>
                  <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Final CTA */}
      <section className="relative overflow-hidden bg-[#040812] text-white pt-14 sm:pt-16 pb-36 sm:pb-32 lg:pb-28">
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
              Your Destination for Independent BMW Care
            </h2>
            <div className="mt-4 space-y-2.5 text-sm sm:text-base text-gray-200 leading-relaxed">
              <p>
                Distance should not prevent you from finding automotive
                expertise appropriate to your vehicle.
              </p>
              <p>
                Contact BTech BMW Service and discover why BMW owners from
                across the region choose specialized care.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                href="/book-appointment"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-gradient-to-r from-[#0078d4] to-[#00a3e0] hover:from-[#0066b2] hover:to-[#008ec4] text-white font-bold text-sm shadow-lg shadow-[#00a3e0]/25 transition-all"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Your Appointment</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href="tel:9169558735"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-white/[0.08] hover:bg-white/[0.15] border border-white/25 text-white font-bold text-sm transition-all"
              >
                <Phone className="w-4 h-4 text-[#00c8ff]" />
                <span>Call (916) 955-8735</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
