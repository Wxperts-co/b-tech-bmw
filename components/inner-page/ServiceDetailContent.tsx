import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Cpu,
  Disc,
  Droplets,
  Fuel,
  Gauge,
  Phone,
  Settings,
  ShieldCheck,
  ThermometerSnowflake,
  UserCheck,
  Wind,
  Wrench,
  Zap,
} from "lucide-react";
import Breadcrum from "@/components/common/Breadcrum";

export interface ServiceBenefit {
  iconKey: string;
  title: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  iconKey: string;
  image: string;
  secondaryImage: string;
  heroDescription: string;
  paragraphs: string[];
  ctaLabel: string;
  benefits: ServiceBenefit[];
  includesTitle: string;
  includes: string[];
  scheduleTitle: string;
  scheduleDescription: string;
  secondaryImageAlt?: string;
  ctaSubtitle: string;
  faqs?: ServiceFaq[];
}

const serviceFaqs = [
  {
    question: "How often should I service my BMW?",
    answer:
      "Service intervals vary according to model, mileage, operating conditions and manufacturer recommendations.",
  },
  {
    question: "Can you perform major BMW engine repairs?",
    answer:
      "Yes. Our engine services include extensive mechanical repairs and complete overhauls when necessary.",
  },
  {
    question: "Do you use OEM BMW parts?",
    answer:
      "We prioritize OEM and high-quality replacement parts appropriate to the repair.",
  },
  {
    question: "Can I book an appointment for a check engine light?",
    answer: "Yes. Contact us to arrange a diagnostic assessment.",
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

function ServiceNavIcon({ iconKey }: { iconKey: string }) {
  const cls = "w-4 h-4 shrink-0";
  switch (iconKey) {
    case "oil":
      return <Droplets className={cls} />;
    case "engine":
      return <Cpu className={cls} />;
    case "transmission":
      return <Settings className={cls} />;
    case "brake":
      return <Disc className={cls} />;
    case "suspension":
      return <Gauge className={cls} />;
    case "diagnostics":
      return <Cpu className={cls} />;
    case "cooling":
      return <ThermometerSnowflake className={cls} />;
    case "electrical":
      return <Zap className={cls} />;
    case "exhaust":
      return <Wind className={cls} />;
    default:
      return <Wrench className={cls} />;
  }
}

function BenefitIcon({ iconKey }: { iconKey: string }) {
  const cls = "w-7 h-7 text-[#0070c0]";
  switch (iconKey) {
    case "gauge":
      return <Gauge className={cls} strokeWidth={1.75} />;
    case "shield":
      return <ShieldCheck className={cls} strokeWidth={1.75} />;
    case "fuel":
      return <Fuel className={cls} strokeWidth={1.75} />;
    case "check":
      return <CheckCircle2 className={cls} strokeWidth={1.75} />;
    default:
      return <Wrench className={cls} strokeWidth={1.75} />;
  }
}

export default function ServiceDetailContent({
  service,
  allServices,
}: {
  service: ServiceItem;
  allServices: ServiceItem[];
}) {
  return (
    <>
      {/* 1. Shared Dark Breadcrumb Banner (/images/breadcrumb-bg.jpg) */}
      <Breadcrum
        title={service.title}
        description={service.heroDescription}
        items={[
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
      />

      {/* 2. White Main Content Area */}
      <section className="bg-white text-gray-900 pt-12 pb-36 sm:pt-16 sm:pb-32 lg:pb-28">
        <div className="w-full max-w-[1920px] mx-auto px-3 sm:px-8 md:px-12 lg:px-16 xl:px-[80px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Sidebar: Our BMW Services + Need Help CTA (below details on mobile) */}
            <aside className="lg:col-span-4 xl:col-span-3 order-2 lg:order-1">
              <div className="bg-[#060d1b] text-white rounded-2xl p-5 shadow-xl border border-slate-800/80">
                <div className="flex items-center gap-2.5 pb-4 border-b border-white/10">
                  <MStripes />
                  <p className="text-lg font-extrabold italic tracking-tight text-white">
                    Our BMW Services
                  </p>
                </div>

                <nav aria-label="Services" className="mt-4 space-y-1.5">
                  {allServices.map((item) => {
                    const isActive = item.slug === service.slug;
                    return (
                      <Link
                        key={item.slug}
                        href={`/services/${item.slug}`}
                        className={
                          isActive
                            ? "flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl bg-gradient-to-r from-[#0066cc] to-[#0099ff] text-white font-bold text-xs sm:text-[13px] shadow-[0_0_20px_rgba(0,140,255,0.4)] border border-sky-300/40 transition-all"
                            : "flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl text-gray-300 hover:text-white hover:bg-white/[0.06] border border-transparent hover:border-white/10 text-xs sm:text-[13px] font-medium transition-all"
                        }
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <span
                            className={
                              isActive ? "text-white" : "text-[#00a3e0]"
                            }
                          >
                            <ServiceNavIcon iconKey={item.iconKey} />
                          </span>
                          <span className="leading-snug">{item.shortTitle}</span>
                        </span>
                        {isActive && <ChevronRight className="w-4 h-4 shrink-0" />}
                      </Link>
                    );
                  })}
                </nav>

                {/* Embedded Dark BMW Image */}
                <div className="mt-5 relative h-28 rounded-xl overflow-hidden border border-white/10" aria-hidden="true">
                  <Image
                    src="/images/service-section-bg-1.jpg"
                    alt=""
                    fill
                    sizes="300px"
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#060d1b] via-transparent to-[#060d1b]/40" />
                </div>

                {/* Need Help Choosing a Service? */}
                <div className="mt-4 pt-2">
                  <MStripes className="mb-2" />
                  <h3 className="text-base font-extrabold italic text-white leading-snug">
                    Need Help Choosing a Service?
                  </h3>
                  <p className="mt-1.5 text-xs text-gray-300 leading-relaxed">
                    Our BMW experts are here to guide you.
                  </p>
                  <Link
                    href="/contact-us"
                    className="mt-4 inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-[#0078d4] to-[#00a3e0] hover:from-[#0066b2] hover:to-[#008ec4] text-white font-bold text-xs shadow-md transition-all"
                  >
                    <span>Contact Us</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </aside>

            {/* Right Main Service Content (first on mobile) */}
            <div className="lg:col-span-8 xl:col-span-9 order-1 lg:order-2">
              {/* Top Heading + Subtle BMW Watermark */}
              <div className="relative flex items-start justify-between gap-6">
                <div>
                  <div className="flex items-center gap-2.5">
                    <MStripes />
                    <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#005596]">
                      BMW Service
                    </span>
                  </div>
                  <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-gray-950">
                    {service.title} in Sacramento
                  </h2>
                </div>

                {/* Subtle BMW Roundel Watermark */}
                <div className="hidden sm:block shrink-0 opacity-20" aria-hidden="true">
                  <svg viewBox="0 0 64 64" className="w-16 h-16">
                    <circle cx="32" cy="32" r="29" fill="none" stroke="#1e293b" strokeWidth="4" />
                    <circle cx="32" cy="32" r="19" fill="none" stroke="#1e293b" strokeWidth="2.5" />
                    <path d="M32 13 A19 19 0 0 1 51 32 L32 32 Z" fill="#0070c0" />
                    <path d="M13 32 A19 19 0 0 0 32 51 L32 32 Z" fill="#0070c0" />
                  </svg>
                </div>
              </div>

              <div className="mt-4 space-y-3 text-sm sm:text-base text-gray-600 leading-relaxed">
                {service.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-5">
                <Link
                  href="/book-appointment"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-gradient-to-r from-[#0078d4] to-[#00a3e0] hover:from-[#0066b2] hover:to-[#008ec4] text-white font-bold text-xs sm:text-sm shadow-md transition-all"
                >
                  <Calendar className="w-4 h-4" />
                  <span>{service.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* 4 Benefit Cards */}
              <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4">
                {service.benefits.map((benefit, idx) => (
                  <div
                    key={idx}
                    className="bg-[#f8fafc] rounded-xl p-4 border border-gray-200/80 text-center flex flex-col items-center justify-center shadow-sm"
                  >
                    <BenefitIcon iconKey={benefit.iconKey} />
                    <p className="mt-2.5 text-xs sm:text-[13px] font-bold text-gray-900 leading-snug">
                      {benefit.title}
                    </p>
                  </div>
                ))}
              </div>

              {/* Dark Featured "Service Includes" Card */}
              <div className="mt-8 rounded-2xl overflow-hidden bg-[#060d1b] text-white grid grid-cols-1 md:grid-cols-12 md:min-h-[380px] lg:min-h-[420px] shadow-xl border border-slate-800">
                <div className="md:col-span-5 relative min-h-[260px] md:min-h-[380px] lg:min-h-[420px]">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 35vw"
                    className="object-cover object-center"
                  />
                  <div className="hidden md:block absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#060d1b] to-transparent" />
                  <div className="md:hidden absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#060d1b] to-transparent" />
                </div>

                <div className="md:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
                  <div className="flex items-center gap-2.5">
                    <MStripes />
                    <h3 className="text-lg sm:text-xl lg:text-2xl font-extrabold italic text-white">
                      {service.includesTitle}
                    </h3>
                  </div>

                  <ul className="mt-5 space-y-3">
                    {service.includes.map((point, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-xs sm:text-sm lg:text-[15px] text-gray-200 leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#00a3e0] shrink-0 mt-1" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* "When to Schedule" Split Card */}
              {/* TODO: Owner to confirm oil-change interval (5,000–7,500 miles, up to 10,000) vs BMW condition-based service */}
              <div className="mt-8 rounded-2xl border border-gray-200 bg-white overflow-hidden grid grid-cols-1 md:grid-cols-12 md:min-h-[360px] lg:min-h-[400px] shadow-sm items-stretch">
                <div className="md:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
                  <MStripes className="mb-2.5" />
                  <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-gray-950 leading-snug">
                    {service.scheduleTitle}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-gray-600 leading-relaxed">
                    {service.scheduleDescription}
                  </p>
                </div>

                <div className="md:col-span-6 relative min-h-[260px] md:min-h-[360px] lg:min-h-[400px] h-full bg-[#040812]">
                  <Image
                    src={service.secondaryImage}
                    alt={service.secondaryImageAlt || service.scheduleTitle}
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover object-center"
                  />
                  <div className="hidden md:block absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent" />
                </div>
              </div>
            </div>
          </div>

          {/* 3. Full-Width "Why Choose BTECH BMW SERVICE?" 4-Card Row */}
          <div className="mt-14 sm:mt-16">
            <div className="text-center">
              <div className="inline-flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3">
                <MStripes className="shrink-0" />
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-950">
                  Why Choose Btech BMW Service ?
                </h2>
              </div>
              <div className="w-14 h-1 bg-[#e31e24] mx-auto mt-3 rounded-full" />
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="bg-[#f8fafc] rounded-xl p-5 border border-gray-200/80 border-b-4 border-b-[#0070c0] text-center shadow-sm">
                <Award className="w-9 h-9 text-[#0070c0] mx-auto" strokeWidth={1.75} />
                <h3 className="mt-3 text-base font-extrabold text-gray-950">
                  BMW-Focused Expertise
                </h3>
              </div>

              <div className="bg-[#f8fafc] rounded-xl p-5 border border-gray-200/80 border-b-4 border-b-[#0070c0] text-center shadow-sm">
                <ShieldCheck className="w-9 h-9 text-[#0070c0] mx-auto" strokeWidth={1.75} />
                <h3 className="mt-3 text-base font-extrabold text-gray-950">
                  Quality Parts &amp; Fluids
                </h3>
              </div>

              <div className="bg-[#f8fafc] rounded-xl p-5 border border-gray-200/80 border-b-4 border-b-[#0070c0] text-center shadow-sm">
                <UserCheck className="w-9 h-9 text-[#0070c0] mx-auto" strokeWidth={1.75} />
                <h3 className="mt-3 text-base font-extrabold text-gray-950">
                  Experienced Technicians
                </h3>
              </div>

              <div className="bg-[#f8fafc] rounded-xl p-5 border border-gray-200/80 border-b-4 border-b-[#0070c0] text-center shadow-sm">
                <Calendar className="w-9 h-9 text-[#0070c0] mx-auto" strokeWidth={1.75} />
                <h3 className="mt-3 text-base font-extrabold text-gray-950">
                  Convenient Scheduling
                </h3>
              </div>
            </div>
          </div>

          {/* 4. Comprehensive BMW Repair & Maintenance Overview */}
          <div className="mt-14 sm:mt-16 rounded-2xl bg-[#f8fafc] border border-gray-200/90 p-6 sm:p-10 shadow-sm">
            <div className="max-w-4xl">
              <div className="flex items-center gap-2.5 mb-2">
                <MStripes />
                <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#005596]">
                  Specialized Equipment. Experienced Technicians. Model-Specific Care.
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-950">
                Comprehensive BMW Repair and Maintenance Services
              </h2>
              <div className="mt-4 space-y-3 text-sm sm:text-base text-gray-600 leading-relaxed">
                <p>
                  BMW vehicles require a thorough understanding of the
                  mechanical and electronic systems responsible for their
                  performance.
                </p>
                <p>
                  At Btech BMW Service, we provide comprehensive automotive
                  maintenance and repair for classic and contemporary BMW
                  models. With more than 30 years of specialized experience, we
                  approach every service according to the vehicle&apos;s
                  configuration, operating condition and individual
                  requirements.
                </p>
                <p>
                  Whether you need an{" "}
                  <Link
                    href="/services/oil-change-routine-maintenance"
                    className="text-inherit hover:underline"
                  >
                    oil change
                  </Link>{" "}
                  or a{" "}
                  <Link
                    href="/services/engine-repair-overhaul"
                    className="text-inherit hover:underline"
                  >
                    complete engine overhaul
                  </Link>
                  , our Sacramento workshop offers the expertise necessary to
                  investigate and address your BMW&apos;s concerns.
                </p>
              </div>
              <div className="mt-6">
                <Link
                  href="/book-appointment"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-gradient-to-r from-[#0078d4] to-[#00a3e0] hover:from-[#0066b2] hover:to-[#008ec4] text-white font-bold text-xs sm:text-sm shadow-md transition-all"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Schedule Your Service</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* 5. Frequently Asked Questions */}
          <div className="mt-14 sm:mt-16">
            <div className="text-center">
              <div className="inline-flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3">
                <MStripes className="shrink-0" />
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-950">
                  Frequently Asked Questions
                </h2>
              </div>
              <div className="w-14 h-1 bg-[#e31e24] mx-auto mt-3 rounded-full" />
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
              {(service.faqs && service.faqs.length > 0 ? service.faqs : serviceFaqs).map((faq) => (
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

          {/* 6. Schedule Your BMW Service Today */}
          <div className="mt-14 sm:mt-16 rounded-2xl bg-[#060d1b] text-white p-6 sm:p-10 border border-slate-800 shadow-xl flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="max-w-2xl">
              <MStripes className="mb-2.5" />
              <h2 className="text-2xl sm:text-3xl font-extrabold italic tracking-tight text-white">
                Schedule Your BMW Service Today
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-gray-300 leading-relaxed">
                {service.ctaSubtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <a
                href="tel:9169558735"
                className="inline-flex items-center gap-2.5 px-5 py-3 rounded-lg bg-white/[0.08] border border-white/20 text-white hover:text-[#00c8ff] font-bold text-sm transition-colors"
              >
                <Phone className="w-4 h-4 text-[#00c8ff]" />
                <span>Call: (916) 955-8735</span>
              </a>

              <Link
                href="/book-appointment"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-[#0078d4] to-[#00a3e0] hover:from-[#0066b2] hover:to-[#008ec4] text-white font-bold text-sm shadow-lg shadow-[#00a3e0]/25 transition-all"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Your Service Appointment</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

    </>
  );
}
