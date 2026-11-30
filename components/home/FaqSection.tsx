"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Is Btech BMW Service an independent BMW repair shop?",
    answer:
      "Yes. We specialize in independent BMW maintenance, diagnostics and mechanical repairs.",
  },
  {
    question: "Do you work on classic BMW vehicles?",
    answer:
      "Yes. Our experience includes earlier models such as the BMW 2002, E30, E36 and E46.",
  },
  {
    question: "Can you diagnose BMW dashboard warning lights?",
    answer:
      "Yes. We use specialized diagnostic equipment to investigate warning lights and vehicle performance concerns.",
  },
  {
    question: "Do I need an appointment?",
    answer: "Yes. Our workshop operates by appointment, Monday through Friday.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="w-full bg-[#060d1b] text-white py-14 sm:py-20 border-t border-white/10"
    >
      <div className="w-full max-w-[1920px] mx-auto px-3 sm:px-8 md:px-12 lg:px-16 xl:px-[80px]">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col items-center text-center mb-10">
            <div className="inline-flex items-center gap-1.5 mb-3" aria-hidden="true">
              <span className="w-2.5 h-4 bg-[#0088CE] -skew-x-[22deg]" />
              <span className="w-2.5 h-4 bg-[#002B7F] -skew-x-[22deg]" />
              <span className="w-2.5 h-4 bg-[#E30613] -skew-x-[22deg]" />
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black italic tracking-tight text-white">
              Frequently Asked Questions
            </h2>

            <div className="w-16 h-[3.5px] bg-[#E30613] mt-3.5 rounded-full" />
          </div>

          <div className="space-y-3.5">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={faq.question}
                  className={`rounded-2xl border transition-colors ${
                    isOpen
                      ? "border-[#00c8ff]/50 bg-white/[0.06]"
                      : "border-white/10 bg-white/[0.03] hover:border-white/25"
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left cursor-pointer"
                    >
                      <span className="text-base sm:text-lg font-extrabold text-white">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#00c8ff] shrink-0 transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </h3>

                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 sm:px-6 pb-5 text-sm sm:text-base text-gray-300 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
