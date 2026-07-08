import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 lg:gap-16">
          <div className="col-span-2 md:col-span-1">
            <div className="font-serif font-bold text-xl mb-4 leading-none">
              DMS{" "}
              <span className="text-gold text-sm font-sans font-semibold">
                Limited
              </span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed">
              A private company limited by banter, headquartered wherever the
              WhatsApp group decides to go next.
            </p>
          </div>

          <div>
            <h4 className="text-[10px] font-semibold uppercase tracking-widest text-white/30 mb-5">
              Company
            </h4>
            <nav className="flex flex-col gap-3">
              {[
                ["/leadership", "Leadership"],
                ["/services", "Services"],
                ["/careers", "Careers"],
              ].map(([href, label]) => (
                <Link
                  key={href}
                  href={href}
                  className="text-sm text-white/50 hover:text-white transition-colors"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h4 className="text-[10px] font-semibold uppercase tracking-widest text-white/30 mb-5">
              Investors
            </h4>
            <nav className="flex flex-col gap-3">
              {[
                ["/investor-relations", "Investor Relations"],
                ["/press", "Press Releases"],
              ].map(([href, label]) => (
                <Link
                  key={href}
                  href={href}
                  className="text-sm text-white/50 hover:text-white transition-colors"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h4 className="text-[10px] font-semibold uppercase tracking-widest text-white/30 mb-5">
              Contact
            </h4>
            <nav className="flex flex-col gap-3">
              <Link
                href="/contact"
                className="text-sm text-white/50 hover:text-white transition-colors"
              >
                Get in Touch
              </Link>
            </nav>
          </div>
        </div>
      </div>

      <div className="border-t border-white/[0.07]">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="mb-4">
            <Link
              href="/privacy"
              className="text-xs text-white/40 hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
          </div>
          <p className="text-xs text-white/25 leading-relaxed">
            DMS Limited is not a registered company in any jurisdiction, yet.
            Nothing on this site constitutes legal, financial, medical, or
            relationship advice, except when Legal insists otherwise, in which
            case it is binding on everyone but Legal. Past performance in Denia
            is not indicative of future hangovers. All synergies generated are
            theoretical. &copy; {year} DMS Limited. All rights reserved, mostly
            by Legal.
          </p>
        </div>
      </div>
    </footer>
  );
}
