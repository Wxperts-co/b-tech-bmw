"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Calendar,
  Car,
  Check,
  Clock,
  Loader2,
  Mail,
  MessageSquare,
  Phone,
  Settings,
  User,
} from "lucide-react";
import { appointmentFormSchema } from "@/lib/form-schemas";
import MathCaptchaField, {
  useMathCaptcha,
} from "@/components/inner-page/MathCaptchaField";

const serviceOptions = [
  "Oil Change & Routine Maintenance",
  "Engine Repair & Overhaul",
  "Transmission Service & Repair",
  "Brake Service & Replacement",
  "Suspension & Steering Repair",
  "BMW Diagnostics",
  "Cooling System Service",
  "Electrical System Repair",
  "Exhaust System Service",
  "General Repair & Maintenance",
];

const timeSlots = [
  "6:00 AM",
  "7:00 AM",
  "8:00 AM",
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
];

export default function BookAppointmentForm() {
  const router = useRouter();
  const [selectedTime, setSelectedTime] = useState("9:00 AM");
  const [detailsLength, setDetailsLength] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const captcha = useMathCaptcha();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;
    setError(null);

    const formData = new FormData(e.currentTarget);
    const payload = {
      name: String(formData.get("name") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      phone: String(formData.get("phone") || "").trim(),
      model: String(formData.get("model") || "").trim(),
      service: String(formData.get("service") || "").trim(),
      date: String(formData.get("date") || "").trim(),
      time: String(formData.get("time") || selectedTime).trim(),
      details: String(formData.get("details") || "").trim(),
      website: String(formData.get("website") || "").trim(),
      captchaAnswer: captcha.answer,
      captchaToken: captcha.token,
    };

    if (payload.website.length > 0) {
      router.push("/thank-you?type=appointment");
      return;
    }

    const parsed = appointmentFormSchema.safeParse(payload);
    if (!parsed.success) {
      setError(
        parsed.error.issues[0]?.message ||
          "Please complete all required appointment fields with valid details."
      );
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/book-appointment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        refreshCaptcha?: boolean;
      };

      if (!res.ok) {
        setError(
          data.error ||
            "Unable to submit your appointment request. Please try again."
        );
        if (data.refreshCaptcha) {
          void captcha.refreshCaptcha();
        }
        return;
      }

      router.push("/thank-you?type=appointment");
    } catch {
      setError(
        "Network error while sending your request. Please try again or call (916) 955-8735."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
      {/* Honeypot anti-spam field */}
      <div
        style={{
          position: "absolute",
          left: "-9999px",
          width: "1px",
          height: "1px",
          opacity: 0,
        }}
        aria-hidden="true"
      >
        <label htmlFor="book-website">Website</label>
        <input
          id="book-website"
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="relative block">
          <label htmlFor="book-name" className="sr-only">
            Full Name
          </label>
          <User className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id="book-name"
            type="text"
            name="name"
            required
            aria-required="true"
            autoComplete="name"
            placeholder="Full Name *"
            className="w-full rounded-xl border border-gray-200 bg-[#f8fafc] pl-10 pr-4 py-3 text-sm text-gray-900 placeholder:text-gray-500 focus:border-[#0078d4] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0078d4]/20"
          />
        </div>

        <div className="relative block">
          <label htmlFor="book-email" className="sr-only">
            Email Address
          </label>
          <Mail className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id="book-email"
            type="email"
            name="email"
            required
            aria-required="true"
            autoComplete="email"
            placeholder="Email Address *"
            className="w-full rounded-xl border border-gray-200 bg-[#f8fafc] pl-10 pr-4 py-3 text-sm text-gray-900 placeholder:text-gray-500 focus:border-[#0078d4] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0078d4]/20"
          />
        </div>

        <div className="relative block">
          <label htmlFor="book-phone" className="sr-only">
            Phone Number
          </label>
          <Phone className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id="book-phone"
            type="tel"
            name="phone"
            required
            aria-required="true"
            autoComplete="tel"
            placeholder="Phone Number *"
            className="w-full rounded-xl border border-gray-200 bg-[#f8fafc] pl-10 pr-4 py-3 text-sm text-gray-900 placeholder:text-gray-500 focus:border-[#0078d4] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0078d4]/20"
          />
        </div>

        <div className="relative block">
          <label htmlFor="book-model" className="sr-only">
            BMW Model
          </label>
          <Car className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id="book-model"
            type="text"
            name="model"
            required
            aria-required="true"
            placeholder="BMW Model (e.g., 330i, X5, M3) *"
            className="w-full rounded-xl border border-gray-200 bg-[#f8fafc] pl-10 pr-4 py-3 text-sm text-gray-900 placeholder:text-gray-500 focus:border-[#0078d4] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0078d4]/20"
          />
        </div>
      </div>

      {/* Full-Width Service Needed */}
      <div className="relative block">
        <label htmlFor="book-service" className="sr-only">
          Service Needed
        </label>
        <Settings className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <select
          id="book-service"
          name="service"
          required
          aria-required="true"
          defaultValue=""
          className="w-full rounded-xl border border-gray-200 bg-[#f8fafc] pl-10 pr-4 py-3 text-sm text-gray-900 focus:border-[#0078d4] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0078d4]/20"
        >
          <option value="" disabled>
            Service Needed *
          </option>
          {serviceOptions.map((service) => (
            <option key={service} value={service}>
              {service}
            </option>
          ))}
        </select>
      </div>

      {/* Date & Preferred Time Slots */}
      <div className="pt-2 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        <div className="md:col-span-5">
          <label
            htmlFor="book-date"
            className="flex items-center gap-2 text-sm font-bold text-gray-900 mb-2.5"
          >
            <Calendar className="w-4 h-4 text-[#0070c0]" />
            <span>Preferred Service Date *</span>
          </label>
          <input
            id="book-date"
            type="date"
            name="date"
            required
            aria-required="true"
            className="w-full rounded-xl border border-gray-200 bg-[#f8fafc] px-4 py-3 text-sm text-gray-900 focus:border-[#0078d4] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0078d4]/20"
          />
        </div>

        <div className="md:col-span-7 md:border-l md:border-gray-200 md:pl-6">
          <div className="flex items-center gap-2 text-sm font-bold text-gray-900 mb-2.5">
            <Clock className="w-4 h-4 text-[#0070c0]" />
            <span>Preferred Time *</span>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
            {timeSlots.map((slot) => {
              const isSelected = selectedTime === slot;
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setSelectedTime(slot)}
                  className={
                    isSelected
                      ? "inline-flex items-center justify-center gap-1 rounded-lg bg-gradient-to-r from-[#0070d6] to-[#00a3e0] text-white text-xs font-bold py-2.5 px-2 shadow-md shadow-[#00a3e0]/25 transition-all cursor-pointer"
                      : "inline-flex items-center justify-center rounded-lg border border-gray-200 bg-[#f8fafc] hover:border-[#0078d4]/60 hover:bg-sky-50 text-gray-800 text-xs font-semibold py-2.5 px-2 transition-all cursor-pointer"
                  }
                >
                  <span>{slot}</span>
                  {isSelected && <Check className="w-3.5 h-3.5 shrink-0" />}
                </button>
              );
            })}
          </div>
          <input type="hidden" name="time" value={selectedTime} />
        </div>
      </div>

      {/* Additional Details */}
      <div className="relative block pt-1">
        <label htmlFor="book-details" className="sr-only">
          Additional Details (Optional)
        </label>
        <MessageSquare className="w-4 h-4 text-gray-500 absolute left-3.5 top-4 pointer-events-none" />
        <textarea
          id="book-details"
          name="details"
          maxLength={200}
          rows={3}
          onChange={(e) => setDetailsLength(e.target.value.length)}
          placeholder="Additional Details (Optional, max 200 characters) — Tell us more about your BMW or the issue you're experiencing..."
          className="w-full rounded-xl border border-gray-200 bg-[#f8fafc] pl-10 pr-4 py-3 text-sm text-gray-900 placeholder:text-gray-500 focus:border-[#0078d4] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0078d4]/20 resize-y"
        />
        <div className="mt-1 text-right text-xs text-gray-500">
          {detailsLength} / 200
        </div>
      </div>

      <MathCaptchaField
        id="book-captcha"
        question={captcha.question}
        loading={captcha.loading}
        answer={captcha.answer}
        onAnswerChange={captcha.setAnswer}
        onRefresh={() => void captcha.refreshCaptcha()}
        inputBgClass="bg-[#f8fafc]"
      />

      {error && (
        <p role="alert" className="text-xs sm:text-sm font-semibold text-red-600 text-center">
          {error}
        </p>
      )}

      {/* Red Gradient Submit CTA */}
      <div className="pt-2 flex flex-col items-center gap-3">
        <button
          type="submit"
          disabled={isSubmitting || captcha.loading || !captcha.token}
          className="inline-flex items-center justify-center gap-2.5 px-9 py-3.5 rounded-xl bg-gradient-to-r from-[#a80010] via-[#e30613] to-[#b8000f] hover:brightness-110 disabled:opacity-60 disabled:cursor-not-allowed text-white font-extrabold text-sm tracking-wide shadow-[0_10px_28px_rgba(227,6,19,0.4)] transition-all cursor-pointer"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Booking Appointment...</span>
            </>
          ) : (
            <>
              <Calendar className="w-4 h-4" />
              <span>Book Appointment</span>
              <span aria-hidden="true">→</span>
            </>
          )}
        </button>

        <p className="text-xs text-gray-500 text-center">
          By submitting, you agree to our{" "}
          <Link href="/privacy-policy" className="underline hover:text-[#0070c0]">
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </form>
  );
}
