"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Car,
  CheckCircle2,
  Mail,
  MessageSquare,
  Phone,
  Send,
  User,
} from "lucide-react";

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
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const payload = {
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      phone: String(formData.get("phone") || ""),
      service: String(formData.get("service") || ""),
      message: String(formData.get("message") || ""),
      website: String(formData.get("website") || ""),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Unable to submit your message. Please try again.");
      } else {
        setSubmitted(true);
      }
    } catch {
      setError("Network error while sending your message. Please call (916) 955-8735.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="mt-6 rounded-2xl bg-sky-50 border border-sky-200 p-6 sm:p-8 text-center shadow-sm">
        <CheckCircle2 className="w-12 h-12 text-[#0070c0] mx-auto" />
        <h3 className="mt-3 text-xl font-extrabold text-gray-950">
          Message Sent Successfully!
        </h3>
        <p className="mt-2 text-sm text-gray-600 max-w-md mx-auto">
          Thank you for contacting Btech BMW Service. Our team will get back to
          you shortly, or call us directly at{" "}
          <a href="tel:9169558735" className="font-bold text-[#0070c0]">
            (916) 955-8735
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0070c0] hover:bg-[#005596] text-white text-xs font-bold transition-colors cursor-pointer"
        >
          Send Another Message
        </button>
      </div>
    );
  }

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
          rows={4}
          placeholder="Your Message *"
          className="w-full rounded-xl border border-gray-200 bg-white/95 pl-10 pr-4 py-3 text-sm text-gray-900 placeholder:text-gray-500 shadow-sm focus:border-[#0078d4] focus:outline-none focus:ring-2 focus:ring-[#0078d4]/20 resize-y"
        />
      </div>

      {error && (
        <p role="alert" className="text-xs sm:text-sm font-semibold text-red-600">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#0068d6] to-[#00a3e0] hover:from-[#0056b8] hover:to-[#008ec4] disabled:opacity-60 text-white font-bold text-sm shadow-lg shadow-[#00a3e0]/30 transition-all cursor-pointer"
      >
        <Send className="w-4 h-4" />
        <span>{submitting ? "Sending..." : "Send Message"}</span>
        <span aria-hidden="true">→</span>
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
