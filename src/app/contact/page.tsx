import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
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
            Get in Touch
          </p>
          <h1 className="font-serif font-bold text-white text-3xl sm:text-4xl lg:text-5xl mb-6 leading-tight">
            Investor &amp; Media Inquiries
          </h1>
          <p className="text-lg text-white/60 max-w-xl leading-relaxed">
            All correspondence is monitored by Legal for banter compliance and
            general tone.
          </p>
        </div>
      </section>

      {/* Contact info */}
      <section className="bg-cream py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            <div className="bg-white rounded-xl p-10 border-t-[3px] border-gold shadow-sm">
              <h3 className="font-serif font-bold text-navy text-xl mb-6">
                Registered Office
              </h3>
              <address className="not-italic text-muted text-sm leading-loose">
                DMS Limited
                <br />
                c/o A Rented Villa
                <br />
                Denia, Comunidad Valenciana
                <br />
                Spain (informally)
              </address>
            </div>

            <div className="bg-white rounded-xl p-10 border-t-[3px] border-gold shadow-sm">
              <h3 className="font-serif font-bold text-navy text-xl mb-6">
                General Enquiries
              </h3>
              <div className="text-muted text-sm leading-relaxed space-y-3">
                <p>
                  For all matters, please contact the Board via the primary
                  communications channel:
                </p>
                <p>
                  <span className="font-semibold text-navy">
                    WhatsApp Group:
                  </span>{" "}
                  &ldquo;Denia Mind Spa&rdquo;
                </p>
                <p>
                  <span className="font-semibold text-navy">
                    Response Time:
                  </span>{" "}
                  3 minutes to 3 weeks, depending on relevance to holiday
                  planning
                </p>
                <p>
                  <span className="font-semibold text-navy">Legal Notice:</span>{" "}
                  Voice notes over 90 seconds will not be listened to
                </p>
              </div>
            </div>
          </div>

          {/* Board notice */}
          <div
            className="rounded-2xl p-10 text-center border border-gold/20 max-w-2xl mx-auto"
            style={{
              background: "linear-gradient(135deg, #0b1f3a 0%, #16305a 100%)",
            }}
          >
            <p className="text-[10px] font-semibold uppercase tracking-widest text-gold mb-5">
              Board Approval Required
            </p>
            <p className="text-white/60 text-sm leading-relaxed mb-8">
              All external communications, partnership proposals, and questions
              about &ldquo;how this makes money&rdquo; must be submitted to the
              full Board and will be answered at the next scheduled offsite.
            </p>
            <Link
              href="/"
              className="inline-flex items-center px-8 py-3 bg-gold text-navy font-semibold rounded hover:bg-gold-light transition-colors text-sm"
            >
              Return to Homepage
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
