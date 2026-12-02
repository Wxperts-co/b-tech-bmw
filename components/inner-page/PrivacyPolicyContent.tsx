/* DRAFT – have counsel review */
import Link from "next/link";
import Breadcrum from "@/components/common/Breadcrum";

export default function PrivacyPolicyContent() {
  return (
    <>
      <Breadcrum
        title="Privacy Policy"
        description="How BTech BMW Service collects, uses, and protects your information."
        items={[{ label: "Privacy Policy" }]}
      />

      <section className="bg-white text-gray-900 pt-14 pb-36 sm:pt-20 sm:pb-32 lg:pb-28">
        <div className="w-full max-w-[1920px] mx-auto px-3 sm:px-8 md:px-12 lg:px-16 xl:px-[80px]">
          <div className="max-w-4xl space-y-8 text-sm sm:text-base text-gray-700 leading-relaxed">
            <div>
              <h2 className="text-2xl font-extrabold text-gray-950">
                1. Information We Collect
              </h2>
              <p className="mt-3">
                When you submit our Contact Us or Book an Appointment forms on
                this website, we collect the information you provide, including
                your full name, email address, phone number, BMW model,
                requested service, preferred appointment date and time, and any
                message or vehicle details you choose to share.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-extrabold text-gray-950">
                2. How We Use Your Information
              </h2>
              <p className="mt-3">
                We use your contact and vehicle information solely to respond to
                your inquiry, coordinate appointment scheduling, discuss BMW
                diagnostic or repair requirements, and communicate about your
                requested service.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-extrabold text-gray-950">
                3. Data Retention and Sharing
              </h2>
              <p className="mt-3">
                We do not sell or rent your personal information to third
                parties. Information submitted through our forms is retained
                only as long as reasonably necessary to manage your service
                inquiries, appointments, and shop records, or as required by
                applicable law.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-extrabold text-gray-950">
                4. California Privacy Rights
              </h2>
              <p className="mt-3">
                If you are a California resident, you may request information
                about the personal data we hold about you or ask that we update
                or delete your submitted contact details, subject to applicable
                legal and recordkeeping obligations.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-extrabold text-gray-950">
                5. Contact Us Regarding Privacy
              </h2>
              <p className="mt-3">
                If you have questions about this Privacy Policy or wish to
                submit a privacy request, contact BTech BMW Service at{" "}
                <a
                  href="mailto:btechbmwservice@gmail.com"
                  className="font-semibold text-[#005596] hover:underline"
                >
                  btechbmwservice@gmail.com
                </a>{" "}
                or call{" "}
                <a
                  href="tel:9169558735"
                  className="font-semibold text-[#005596] hover:underline"
                >
                  (916) 955-8735
                </a>
                . You may also return to{" "}
                <Link
                  href="/contact-us"
                  className="font-semibold text-[#005596] hover:underline"
                >
                  Contact Us
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
