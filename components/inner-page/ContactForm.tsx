"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Car,
  Loader2,
  Mail,
  MessageSquare,
  Phone,
  Send,
  User,
} from "lucide-react";
import { contactFormSchema } from "@/lib/form-schemas";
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

export default function ContactForm() {
  const router = useRouter();
  const [messageLength, setMessageLength] = useState(0);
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
      service: String(formData.get("service") || "").trim(),
      message: String(formData.get("message") || "").trim(),
      website: String(formData.get("website") || "").trim(),
      captchaAnswer: captcha.answer,
      captchaToken: captcha.token,
    };

    if (payload.website.length > 0) {
      router.push("/thank-you?type=contact");
      return;
    }

    const parsed = contactFormSchema.safeParse(payload);
    if (!parsed.success) {
      setError(
        parsed.error.issues[0]?.message ||
          "Please complete all required fields with valid contact details."
      );
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        refreshCaptcha?: boolean;
      };

      if (!res.ok) {
        setError(data.error || "Unable to send your message. Please try again.");
        if (data.refreshCaptcha) {
          void captcha.refreshCaptcha();
        }
        return;
      }

      router.push("/thank-you?type=contact");
    } catch {
      setError(
        "Network error while sending your message. Please try again or call (916) 955-8735."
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
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="relative block">
          <label htmlFor="contact-name" className="sr-only">
            Full Name
          </label>
          <User className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id="contact-name"
            type="text"
            name="name"
            required
            aria-required="true"
            autoComplete="name"
            placeholder="Full Name *"
            className="w-full rounded-xl border border-gray-200 bg-white/95 pl-10 pr-4 py-3 text-sm text-gray-900 placeholder:text-gray-500 shadow-sm focus:border-[#0078d4] focus:outline-none focus:ring-2 focus:ring-[#0078d4]/20"
          />
        </div>

        <div className="relative block">
          <label htmlFor="contact-email" className="sr-only">
            Email Address
          </label>
          <Mail className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id="contact-email"
            type="email"
            name="email"
            required
            aria-required="true"
            autoComplete="email"
            placeholder="Email Address *"
            className="w-full rounded-xl border border-gray-200 bg-white/95 pl-10 pr-4 py-3 text-sm text-gray-900 placeholder:text-gray-500 shadow-sm focus:border-[#0078d4] focus:outline-none focus:ring-2 focus:ring-[#0078d4]/20"
          />
        </div>

        <div className="relative block">
          <label htmlFor="contact-phone" className="sr-only">
            Phone Number
          </label>
          <Phone className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id="contact-phone"
            type="tel"
            name="phone"
            required
            aria-required="true"
            autoComplete="tel"
            placeholder="Phone Number *"
            className="w-full rounded-xl border border-gray-200 bg-white/95 pl-10 pr-4 py-3 text-sm text-gray-900 placeholder:text-gray-500 shadow-sm focus:border-[#0078d4] focus:outline-none focus:ring-2 focus:ring-[#0078d4]/20"
          />
        </div>

        <div className="relative block">
          <label htmlFor="contact-service" className="sr-only">
            Service Needed
          </label>
          <Car className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <select
            id="contact-service"
            name="service"
            required
            aria-required="true"
            defaultValue=""
            className="w-full rounded-xl border border-gray-200 bg-white/95 pl-10 pr-4 py-3 text-sm text-gray-900 shadow-sm focus:border-[#0078d4] focus:outline-none focus:ring-2 focus:ring-[#0078d4]/20"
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
      </div>

      <div className="relative block">
        <label htmlFor="contact-message" className="sr-only">
          Your Message
        </label>
        <MessageSquare className="w-4 h-4 text-gray-500 absolute left-3.5 top-3.5 pointer-events-none" />
        <textarea
          id="contact-message"
          name="message"
          required
          aria-required="true"
          maxLength={200}
          rows={4}
          onChange={(e) => setMessageLength(e.target.value.length)}
          placeholder="Your Message * (max 200 characters)"
          className="w-full rounded-xl border border-gray-200 bg-white/95 pl-10 pr-4 py-3 text-sm text-gray-900 placeholder:text-gray-500 shadow-sm focus:border-[#0078d4] focus:outline-none focus:ring-2 focus:ring-[#0078d4]/20 resize-y"
        />
        <div className="mt-1 text-right text-xs text-gray-500">
          {messageLength} / 200
        </div>
      </div>

      <MathCaptchaField
        id="contact-captcha"
        question={captcha.question}
        loading={captcha.loading}
        answer={captcha.answer}
        onAnswerChange={captcha.setAnswer}
        onRefresh={() => void captcha.refreshCaptcha()}
        inputBgClass="bg-white/95"
      />

      {error && (
        <p role="alert" className="text-xs sm:text-sm font-semibold text-red-600">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting || captcha.loading || !captcha.token}
        className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#0068d6] to-[#00a3e0] hover:from-[#0056b8] hover:to-[#008ec4] disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold text-sm shadow-lg shadow-[#00a3e0]/30 transition-all cursor-pointer"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Sending Message...</span>
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            <span>Send Message</span>
            <span aria-hidden="true">→</span>
          </>
        )}
      </button>

      <p className="text-xs text-gray-500">
        By submitting, you agree to our{" "}
        <Link href="/privacy-policy" className="underline hover:text-[#0070c0]">
          Privacy Policy
        </Link>
        .
      </p>
    </form>
  );
}
