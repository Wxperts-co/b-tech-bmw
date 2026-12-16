"use client";

import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";

interface TestimonialItem {
  name: string;
  initials: string;
  text: string;
}

const READ_REVIEWS_URL =
  "https://www.google.com/search?hl=en&q=Btech+Bmw+Service+llc&ludocid=9606610120725376730&lsig=AB86z5WC9ET02GNnLr1i5mbjYXMI#lkt=LocalPoiPhotos&mpd=~7798013868144955667/customers/reviews&lrd=0x809adacecfd30bc7:0x85518901bd822eda,1,,,,";

const WRITE_REVIEW_URL =
  "https://www.google.com/search?hl=en&q=Btech+Bmw+Service+llc&ludocid=9606610120725376730&lsig=AB86z5WC9ET02GNnLr1i5mbjYXMI#lkt=LocalPoiPhotos&mpd=~7798013868144955667/customers/reviews&lrd=0x809adacecfd30bc7:0x85518901bd822eda,3,,,,";

const testimonials: TestimonialItem[] = [
  {
    name: "Lisa Perry",
    initials: "LP",
    text: "They're extremely honest. I took my car to have tires put on at a very large chain tire shop. I was told my vehicle needed a lot of expensive work. I brought it here and was told I only needed part of the work done and the rest really was not enough to require or justify being done right away. Saved me a ton of money. They're very friendly and not overly priced at all. I've been very pleased with all the work they've been doing, and that for a BMW, it has not cost me an arm and a leg.",
  },
  {
    name: "Chris Ingram",
    initials: "CI",
    text: "This mechanic has to be one of the best I've ever seen they basically have one guy running this entire shop I don't know how he does it he's like a superhero of sorts. Seems to know everything about every BMW I've ever brought in without question. Always gives me prices that are better than anywhere I've ever been or had quotes on any of my cars. It's kind of weird I think he was wearing a cape one day and flew in just in time to get me out of there so I can make it to my wedding my car drove like it was brand new. If you're not going to the shop you're going to the wrong shop.",
  },
  {
    name: "Kyle Marler",
    initials: "KM",
    text: "Such an awesome shop took my car in to have the ac looked at and why my fans were running full speed all the time, told me to pull my car in the garage fixed my ac instantly charged me way less than anywhere else would have, then hooked my car up to diagnostic and found the water pump and thermostat failing codes, full transparency these guys will show you the proof of what's actually happening and what needs done and will not overcharge you. Convenient fast reliable and most of all affordable, as bmw can be expensive to maintain but as long as I own bmw my work and maintenance will be done here. Best service around!",
  },
  {
    name: "Peter Bang",
    initials: "PB",
    text: "Ok so I haven't actually been to this place, what I did was called and spoke with a very sweet lady that I believe works at the front desk as well as a Gentleman that works on the cars. Let me just tell you 1st impression 5 stars to both of them. I called on a Fri like 20 min before closing on a holiday weekend and these people couldn't be nicer and more helpful. Just how they handle them selves me out the gate on a phone call wins my business for sure. I don't think you could go wrong with this one folks.",
  },
  {
    name: "Matthew Kinney",
    initials: "MK",
    text: "Charlie and Brian are awesome. After you get burned at the dealership, this is the place you need to take you BMW. Their prices are more than fair. We take our 325i there every time we need a repair or routine maintenance. What I love the most is the personal attention. They do not rush me, and I feel as if I am not just a tool to keep their service bay full, which is how I feel at Niello. They show me the old broken parts that they replace which builds trust, and they often hook the car up to their scanner when I drop it off, giving me immediate service and making me feel special. I could not recommend them any more highly. I want to buy another BMW after we get rid of ours (which may be never) just so I can keep receiving this kind of service.",
  },
];

function GoogleIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        fill="#EA4335"
      />
    </svg>
  );
}

export default function TestimonialsSection() {
  const [cardsPerView, setCardsPerView] = useState(3);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [expandedReview, setExpandedReview] = useState<string | null>(null);

  useEffect(() => {
    const updateCardsPerView = () => {
      if (window.innerWidth >= 1024) {
        setCardsPerView(3);
      } else if (window.innerWidth >= 768) {
        setCardsPerView(2);
      } else {
        setCardsPerView(1);
      }
    };

    updateCardsPerView();
    window.addEventListener("resize", updateCardsPerView);
    return () => window.removeEventListener("resize", updateCardsPerView);
  }, []);

  const maxIndex = Math.max(0, testimonials.length - cardsPerView);
  const safeIndex = Math.min(currentIndex, maxIndex);

  useEffect(() => {
    if (isPaused || maxIndex <= 0) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused, maxIndex]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  return (
    <section
      id="testimonials"
      className="relative w-full bg-[#f8fafc] text-gray-900 py-14 sm:py-20 border-t border-gray-200 overflow-hidden"
    >
      {/* Subtle Ambient Blue Glow */}
      <div
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_75%_45%_at_50%_0%,rgba(0,114,206,0.08),transparent)]"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[1920px] mx-auto px-3 sm:px-8 md:px-12 lg:px-16 xl:px-[80px]">
        {/* Section Header + Google Review Action Buttons */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-2 mb-3">
              <div className="inline-flex items-center gap-1" aria-hidden="true">
                <span className="w-2.5 h-4 bg-[#0088CE] -skew-x-[22deg]" />
                <span className="w-2.5 h-4 bg-[#002B7F] -skew-x-[22deg]" />
                <span className="w-2.5 h-4 bg-[#E30613] -skew-x-[22deg]" />
              </div>
              <span className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em] text-[#005596]">
                Customer Testimonials
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black italic tracking-tight text-[#0d2240]">
              What Sacramento BMW Owners Say
            </h2>

            <div className="w-16 h-[3.5px] bg-[#E30613] mt-3.5 rounded-full" />

            <p className="mt-3 text-sm sm:text-base text-gray-600 max-w-2xl leading-relaxed">
              Read real experiences from BMW drivers who trust Btech BMW Service
              for honest diagnostics, fair pricing, and personal attention.
            </p>
          </div>

          {/* Google Read & Write Review Buttons */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={READ_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-white border border-gray-300 hover:border-[#0072CE] text-[#0d2240] hover:text-[#0072CE] text-xs sm:text-sm font-bold shadow-sm hover:shadow-md transition-all"
            >
              <GoogleIcon className="w-4 h-4 shrink-0" />
              <span>Read Reviews</span>
            </a>

            <a
              href={WRITE_REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-gradient-to-r from-[#0052b4] to-[#0088CE] hover:brightness-110 text-white text-xs sm:text-sm font-bold shadow-md shadow-[#0072CE]/20 transition-all"
            >
              <span className="w-5 h-5 rounded-full bg-white flex items-center justify-center shrink-0">
                <GoogleIcon className="w-3.5 h-3.5" />
              </span>
              <span>Write a Review</span>
            </a>
          </div>
        </div>

        {/* 3-Card Testimonial Slider */}
        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{
                transform: `translateX(-${(safeIndex * 100) / cardsPerView}%)`,
              }}
            >
              {testimonials.map((review) => (
                <div
                  key={review.name}
                  className="shrink-0 px-2.5 sm:px-3"
                  style={{ width: `${100 / cardsPerView}%` }}
                >
                  <article className="relative h-full flex flex-col justify-between rounded-2xl bg-white border border-gray-200/90 shadow-[0_10px_30px_rgba(13,34,64,0.06)] hover:shadow-[0_16px_40px_rgba(0,114,206,0.12)] hover:border-[#0072CE]/40 transition-all duration-300 p-6 sm:p-7 overflow-hidden">
                    {/* BMW M-Sport Top Accent Strip */}
                    <div
                      className="absolute top-0 inset-x-0 h-1 flex"
                      aria-hidden="true"
                    >
                      <span className="flex-1 bg-[#0088CE]" />
                      <span className="flex-1 bg-[#002B7F]" />
                      <span className="flex-1 bg-[#E30613]" />
                    </div>

                    <div>
                      {/* Top Row: 5 Stars + Google Badge */}
                      <div className="flex items-center justify-between gap-3 mb-4 pt-1">
                        <div
                          className="flex items-center gap-1"
                          aria-label="5 out of 5 stars"
                        >
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className="w-4 h-4 fill-[#FBBC05] text-[#FBBC05]"
                            />
                          ))}
                        </div>

                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gray-50 border border-gray-200 text-[11px] font-bold text-gray-600">
                          <GoogleIcon className="w-3.5 h-3.5 shrink-0" />
                          <span>Google Review</span>
                        </div>
                      </div>

                      {/* Quote Icon */}
                      <Quote
                        className="w-7 h-7 text-[#0072CE]/20 mb-2.5"
                        aria-hidden="true"
                      />

                      {/* Exact Review Text */}
                      <p
                        className={`text-xs sm:text-sm text-gray-700 leading-relaxed ${
                          expandedReview === review.name
                            ? ""
                            : "lg:line-clamp-[9]"
                        }`}
                      >
                        {review.text}
                      </p>
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedReview((prev) =>
                            prev === review.name ? null : review.name
                          )
                        }
                        className="hidden lg:inline-block mt-1.5 text-xs font-bold text-[#0072CE] hover:underline cursor-pointer"
                      >
                        {expandedReview === review.name
                          ? "Show less"
                          : "Read more"}
                      </button>
                    </div>

                    {/* Reviewer Footer */}
                    <div className="mt-5 pt-4 border-t border-gray-100 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0052b4] to-[#0088CE] text-white font-extrabold text-xs flex items-center justify-center shrink-0 shadow-sm">
                        {review.initials}
                      </div>
                      <div>
                        <p className="text-sm font-extrabold text-[#0d2240]">
                          {review.name}
                        </p>
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          {/* Slider Controls: Prev / Dots / Next */}
          <div className="mt-8 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Go to review slide ${idx + 1}`}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    safeIndex === idx
                      ? "w-8 bg-[#0072CE]"
                      : "w-2.5 bg-gray-300 hover:bg-gray-400"
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous reviews"
                className="w-10 h-10 rounded-full bg-white border border-gray-300 hover:border-[#0072CE] text-[#0d2240] hover:text-[#0072CE] flex items-center justify-center shadow-sm transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next reviews"
                className="w-10 h-10 rounded-full bg-[#0d2240] hover:bg-[#0072CE] text-white flex items-center justify-center shadow-sm transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
