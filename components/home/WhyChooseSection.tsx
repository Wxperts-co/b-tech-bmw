import {
  Award,
  CheckCircle2,
  Cpu,
  History,
  ShieldCheck,
  Wrench,
} from "lucide-react";

const whyChooseBlocks = [
  {
    icon: Award,
    title: "More Than 30 Years of BMW Experience",
    description:
      "Decades of working with BMW vehicles provide valuable insight into their mechanical characteristics and evolving technology.",
  },
  {
    icon: Cpu,
    title: "Advanced Diagnostic Equipment",
    description:
      "Specialized diagnostic tools help us evaluate vehicle concerns before recommending repairs.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Replacement Parts",
    description:
      "We prioritize OEM and high-quality components appropriate to your BMW's service requirements.",
  },
  {
    icon: CheckCircle2,
    title: "Honest Service Recommendations",
    description:
      "We believe customers should understand what their vehicle needs and why particular repairs are recommended.",
  },
  {
    icon: Wrench,
    title: "Independent BMW Expertise",
    description:
      "Receive focused automotive care outside the traditional dealership environment.",
  },
  {
    icon: History,
    title: "Experience With Classic and Modern BMWs",
    description:
      "Our knowledge extends from traditional mechanical systems to contemporary BMW technology.",
  },
];

export default function WhyChooseSection() {
  return (
    <section
      id="why-choose"
      className="w-full bg-[#060d1b] text-white py-14 sm:py-20 border-t border-white/10"
    >
      <div className="w-full max-w-[1920px] mx-auto px-3 sm:px-8 md:px-12 lg:px-16 xl:px-[80px]">
        <div className="flex flex-col items-center text-center mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-1.5 mb-3" aria-hidden="true">
            <span className="w-2.5 h-4 bg-[#0088CE] -skew-x-[22deg]" />
            <span className="w-2.5 h-4 bg-[#002B7F] -skew-x-[22deg]" />
            <span className="w-2.5 h-4 bg-[#E30613] -skew-x-[22deg]" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-black italic tracking-tight text-white">
            Why Choose BTech BMW Service?
          </h2>

          <div className="w-16 h-[3.5px] bg-[#E30613] mt-3.5 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyChooseBlocks.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl bg-white/[0.04] border border-white/10 border-b-4 border-b-[#00c8ff] p-6 sm:p-7 shadow-lg hover:bg-white/[0.07] transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-sky-500/10 border border-sky-400/25 flex items-center justify-center">
                  <Icon className="w-6 h-6 text-[#00c8ff]" strokeWidth={1.75} />
                </div>

                <h3 className="mt-4 text-lg font-extrabold text-white leading-snug">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm text-gray-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
