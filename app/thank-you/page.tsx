import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Calendar, CheckCircle2, Phone } from "lucide-react";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";

export const metadata: Metadata = {
  title: "Thank You | BTech BMW Service & Repair",
  description:
    "Thank you for contacting BTech BMW Service & Repair in Sacramento, CA. Our BMW specialists have received your request.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function ThankYouPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const { type } = await searchParams;
  const isAppointment = type === "appointment";

  return (
    <>
      <Header />
      <main className="bg-gradient-to-b from-[#f8fafc] to-white py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto rounded-3xl border border-sky-100 bg-white p-8 sm:p-12 text-center shadow-xl shadow-sky-900/5">
          <div className="w-16 h-16 rounded-full bg-sky-50 border border-sky-200 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-9 h-9 text-[#0070c0]" />
          </div>

          <h1 className="mt-6 text-3xl sm:text-4xl font-extrabold text-gray-950 tracking-tight">
            {isAppointment
              ? "Appointment Request Received!"
              : "Thank You for Contacting Us!"}
          </h1>

          <p className="mt-4 text-base text-gray-600 leading-relaxed">
            {isAppointment
              ? "We have sent a confirmation email to your inbox. Our Sacramento BMW specialists will review your preferred date and time and confirm your appointment shortly."
              : "We have sent a confirmation email to your inbox. Our Sacramento BMW specialists have received your message and will get back to you shortly."}
          </p>

          <div className="mt-6 rounded-2xl bg-[#f8fafc] border border-gray-200 p-4 text-sm text-gray-700">
            Need immediate assistance? Call us directly at{" "}
            <a
              href="tel:9169558735"
              className="font-bold text-[#0070c0] hover:underline"
            >
              (916) 955-8735
            </a>{" "}
            (Mon–Fri, 6:00 AM – 1:00 PM).
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#0068d6] to-[#00a3e0] hover:from-[#0056b8] hover:to-[#008ec4] text-white font-bold text-sm shadow-md shadow-[#00a3e0]/25 transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </Link>

            {isAppointment ? (
              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-gray-800 font-bold text-sm transition-colors"
              >
                <Phone className="w-4 h-4 text-[#0070c0]" />
                <span>Explore Services</span>
              </Link>
            ) : (
              <Link
                href="/book-appointment"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-gray-800 font-bold text-sm transition-colors"
              >
                <Calendar className="w-4 h-4 text-[#0070c0]" />
                <span>Book an Appointment</span>
              </Link>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
