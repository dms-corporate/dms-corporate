import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="py-20 lg:py-28"
        style={{
          background: "linear-gradient(135deg, #0b1f3a 0%, #16305a 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-gold/70 mb-5">
            Legal
          </p>
          <h1 className="font-serif font-bold text-white text-3xl sm:text-4xl lg:text-5xl mb-6 leading-tight">
            Privacy Policy
          </h1>
          <p className="text-lg text-white/60 max-w-xl leading-relaxed">
            Last updated: 8 July 2026
          </p>
        </div>
      </section>

      {/* Policy content */}
      <section className="bg-cream py-20">
        <div className="max-w-3xl mx-auto px-6">
          <div className="bg-white rounded-xl p-8 sm:p-12 border-t-[3px] border-gold shadow-sm space-y-10">
            <div className="space-y-3">
              <h2 className="font-serif font-bold text-navy text-2xl">
                Overview
              </h2>
              <p className="text-muted text-sm leading-relaxed">
                This website does not collect, store, or process any personal
                data about its visitors. There are no accounts to create, no
                forms that save your information, and no tracking of your
                activity. You can browse this site without providing any
                personal details.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-serif font-bold text-navy text-2xl">
                Information We Collect
              </h2>
              <p className="text-muted text-sm leading-relaxed">
                None. We do not collect names, email addresses, phone numbers,
                payment details, or any other personal information through this
                website.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-serif font-bold text-navy text-2xl">
                Cookies and Tracking
              </h2>
              <p className="text-muted text-sm leading-relaxed">
                We do not use cookies for tracking or advertising, and we do not
                run analytics or third-party tracking scripts that identify you.
                No behavioural profile is built about you when you visit.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-serif font-bold text-navy text-2xl">
                Third-Party Services
              </h2>
              <p className="text-muted text-sm leading-relaxed">
                This site is hosted by a third-party provider. As is standard
                for web hosting, the provider may automatically log basic
                technical information such as IP addresses and browser type for
                the purpose of delivering the site and maintaining its security.
                This processing is carried out by the host and is not used by us
                to identify or track individual visitors.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-serif font-bold text-navy text-2xl">
                Your Rights
              </h2>
              <p className="text-muted text-sm leading-relaxed">
                Because we hold no personal data about you, there is nothing for
                us to access, correct, or delete. If you have any questions about
                this policy, you are welcome to get in touch.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-serif font-bold text-navy text-2xl">
                Changes to This Policy
              </h2>
              <p className="text-muted text-sm leading-relaxed">
                If our practices change, we will update this page and revise the
                &ldquo;Last updated&rdquo; date above.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-serif font-bold text-navy text-2xl">
                Contact
              </h2>
              <p className="text-muted text-sm leading-relaxed">
                For any questions about this privacy policy, please use the
                details on our{" "}
                <Link
                  href="/contact"
                  className="text-navy font-semibold underline decoration-gold underline-offset-2 hover:text-gold transition-colors"
                >
                  contact page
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
