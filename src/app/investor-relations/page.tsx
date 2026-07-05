import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Investor Relations",
};

const EARNINGS_REMARKS = [
  {
    role: "Office of the Rotating CEO",
    quote:
      "We remain cautiously optimistic about our full-year outlook, provided Engineering ships the fourth gate before anyone asks about the fifth. Synergies across our Legal and Survey divisions continue to exceed expectations, largely because nobody is checking.",
  },
  {
    role: "Chief Legal Officer",
    quote:
      "I'd like to formally note, for the record, that I advised against several of the decisions reflected in this quarter's results. That advice was, once again, overruled by a simple majority vote and two rounds of beers.",
  },
  {
    role: "Chief Technology Officer",
    quote:
      "The website is live. That was the ask. Scope has not, and will not, creep beyond this point. Probably.",
  },
  {
    role: "Office of the Rotating CEO",
    quote:
      "Bully. Absolutely bully. Lads, lads, lads — that's the whole update. Meeting adjourned to the bar.",
  },
];

const GATES = [
  {
    unit: "Gate No. 1",
    recipient: "J. Litchfield",
    warranty: "Standard",
    status: "Settled",
    settled: true,
  },
  {
    unit: "Gate No. 2",
    recipient: "J. Litchfield",
    warranty: '"Good for 50 years. Built by the best."',
    status: "Settled",
    settled: true,
  },
  {
    unit: "Gate No. 3",
    recipient: "J. Litchfield",
    warranty: "50 years, +12 months renegotiated",
    status: "Settled",
    settled: true,
  },
  {
    unit: "Gate No. 4",
    recipient: "J. Litchfield",
    warranty: "Under review",
    status: "Delivered, Valuation Disputed",
    settled: false,
  },
  {
    unit: "Gate No. 5",
    recipient: "J. Litchfield",
    warranty: '"Double gates or no gates" — J. Badger',
    status: "In Negotiation",
    settled: false,
  },
];

const RISKS = [
  {
    label: "Concentration risk:",
    text: "100% of revenue-generating activity depends on five people remaining friends, which is going well so far.",
  },
  {
    label: "Key person risk:",
    text: "The entire organisation may cease trading if the group chat goes quiet for more than 72 hours.",
  },
  {
    label: "Currency risk:",
    text: "All transactions are denominated in Euros, rounds, favours owed, and, since 2022, Gates (see Gate Standard Reserve below).",
  },
  {
    label: "Regulatory risk:",
    text: "DMS Limited is not yet registered with Companies House. Legal has been asked to look into this. Legal has not looked into this.",
  },
  {
    label: "Operational risk:",
    text: "Core infrastructure (the villa WiFi) is a known single point of failure.",
  },
  {
    label: "Supply risk:",
    text: "Dick magnet reserves have fallen 78% quarter-on-quarter (see Fig. 2). The Board has authorised emergency reprocurement. We need more dick magnets.",
  },
  {
    label: "Transport risk:",
    text: "Standing company policy is to substantially overpay every taxi and head inland at the earliest opportunity, for reasons the Board declines to elaborate on, without prejudice.",
  },
];

export default function InvestorRelationsPage() {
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
            Investor Relations
          </p>
          <h1 className="font-serif font-bold text-white text-3xl sm:text-4xl lg:text-5xl mb-6 leading-tight">
            DMS Limited (Private) — Shareholder Information
          </h1>
          <p className="text-lg text-white/60 max-w-xl leading-relaxed">
            DMS Limited is not publicly traded, has no shares in issue, and no
            formal mechanism for investment. This has not stopped us producing a
            chart.
          </p>
        </div>
      </section>

      {/* Gate Standard Chart */}
      <section className="bg-cream py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-10">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-gold mb-4">
              Reserve Growth
            </p>
            <h2 className="font-serif font-bold text-navy text-3xl lg:text-4xl leading-snug">
              Gate Standard Reserve Growth (Entirely Real)
            </h2>
          </div>
          <div className="bg-white rounded-xl p-8 shadow-sm overflow-hidden">
            <svg
              viewBox="0 0 600 220"
              preserveAspectRatio="none"
              role="img"
              aria-label="Step chart of cumulative gates delivered under the Gate Standard: four settled between 2022 and 2025, a fifth pending with disputed valuation in 2026"
              className="w-full"
              style={{ height: "220px" }}
            >
              <line x1="0" y1="20" x2="600" y2="20" stroke="#d9d3c4" strokeWidth="1" />
              <line x1="0" y1="56" x2="600" y2="56" stroke="#d9d3c4" strokeWidth="1" />
              <line x1="0" y1="92" x2="600" y2="92" stroke="#d9d3c4" strokeWidth="1" />
              <line x1="0" y1="128" x2="600" y2="128" stroke="#d9d3c4" strokeWidth="1" />
              <line x1="0" y1="164" x2="600" y2="164" stroke="#d9d3c4" strokeWidth="1" />
              <line x1="0" y1="200" x2="600" y2="200" stroke="#d9d3c4" strokeWidth="2" />
              <polyline
                fill="rgba(201,162,39,0.10)"
                stroke="none"
                points="0,200 90,200 90,164 220,164 220,128 340,128 340,92 460,92 460,56 580,56 580,220 0,220"
              />
              <polyline
                fill="none"
                stroke="#c9a227"
                strokeWidth="3"
                points="0,200 90,200 90,164 220,164 220,128 340,128 340,92 460,92 460,56 580,56"
              />
              <polyline
                fill="none"
                stroke="#b23b3b"
                strokeWidth="3"
                strokeDasharray="6,5"
                points="580,56 595,20"
              />
              <circle cx="90" cy="164" r="4" fill="#c9a227" />
              <circle cx="220" cy="128" r="4" fill="#c9a227" />
              <circle cx="340" cy="92" r="4" fill="#c9a227" />
              <circle cx="460" cy="56" r="4" fill="#c9a227" />
              <circle cx="595" cy="20" r="4" fill="#fff" stroke="#b23b3b" strokeWidth="2" />
              <text x="90" y="152" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="12" fontWeight="600" fill="#0b1f3a">G1</text>
              <text x="220" y="116" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="12" fontWeight="600" fill="#0b1f3a">G2</text>
              <text x="340" y="80" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="12" fontWeight="600" fill="#0b1f3a">G3</text>
              <text x="460" y="44" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="12" fontWeight="600" fill="#0b1f3a">G4</text>
              <text x="555" y="15" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="12" fontWeight="700" fill="#b23b3b">G5*</text>
              <text x="45" y="216" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="12" fill="#5c6470">2022</text>
              <text x="155" y="216" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="12" fill="#5c6470">2023</text>
              <text x="280" y="216" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="12" fill="#5c6470">2024</text>
              <text x="400" y="216" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="12" fill="#5c6470">2025</text>
              <text x="530" y="216" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="12" fill="#5c6470">2026</text>
            </svg>
            <p className="text-center text-muted text-xs mt-4">
              Fig. 1 — Cumulative Gate Standard reserve, 2022–present. *Gate 5
              reflects an unsettled wager and is not recognised as delivered
              pending Engineering sign-off.
            </p>
          </div>
        </div>
      </section>

      {/* Dick Magnet Chart */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-10">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-gold mb-4">
              Procurement
            </p>
            <h2 className="font-serif font-bold text-navy text-3xl lg:text-4xl mb-4 leading-snug">
              Quarterly Dick Magnet Procurement
            </h2>
            <p className="text-muted">
              Disclosed at the request of the Board. We need more dick magnets.
            </p>
          </div>
          <div className="bg-cream rounded-xl p-8 overflow-hidden">
            <svg
              viewBox="0 0 600 220"
              role="img"
              aria-label="Bar chart of dick magnets purchased per quarter: Q1 six, Q2 nine, Q3 seven, Q4 two"
              className="w-full"
              style={{ height: "220px" }}
            >
              <line x1="0" y1="40" x2="600" y2="40" stroke="#d9d3c4" strokeWidth="1" />
              <line x1="0" y1="90" x2="600" y2="90" stroke="#d9d3c4" strokeWidth="1" />
              <line x1="0" y1="140" x2="600" y2="140" stroke="#d9d3c4" strokeWidth="1" />
              <line x1="0" y1="200" x2="600" y2="200" stroke="#d9d3c4" strokeWidth="2" />
              <rect x="60" y="104" width="100" height="96" rx="4" fill="#c9a227">
                <title>Q1: 6 units</title>
              </rect>
              <text x="110" y="94" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="14" fontWeight="600" fill="#0b1f3a">6</text>
              <text x="110" y="216" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="13" fill="#5c6470">Q1</text>
              <rect x="200" y="56" width="100" height="144" rx="4" fill="#c9a227">
                <title>Q2: 9 units</title>
              </rect>
              <text x="250" y="46" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="14" fontWeight="600" fill="#0b1f3a">9</text>
              <text x="250" y="216" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="13" fill="#5c6470">Q2</text>
              <rect x="340" y="88" width="100" height="112" rx="4" fill="#c9a227">
                <title>Q3: 7 units</title>
              </rect>
              <text x="390" y="78" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="14" fontWeight="600" fill="#0b1f3a">7</text>
              <text x="390" y="216" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="13" fill="#5c6470">Q3</text>
              <rect x="480" y="168" width="100" height="32" rx="4" fill="#b23b3b">
                <title>Q4: 2 units — critical shortfall</title>
              </rect>
              <text x="530" y="158" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="14" fontWeight="600" fill="#0b1f3a">2</text>
              <text x="530" y="216" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="13" fill="#5c6470">Q4</text>
            </svg>
            <p className="text-center text-muted text-xs mt-4">
              Fig. 2 — Dick magnet reserves have declined 78% since Q2. The
              Board considers this unsustainable. We need more dick magnets.
            </p>
          </div>
        </div>
      </section>

      {/* Q3 Earnings Remarks */}
      <section className="bg-cream py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-12">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-gold mb-4">
              Q3 Earnings Call
            </p>
            <h2 className="font-serif font-bold text-navy text-3xl lg:text-4xl">
              Selected Remarks from Management
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            {EARNINGS_REMARKS.map(({ role, quote }, i) => (
              <div
                key={i}
                className="bg-white rounded-xl p-8 border-l-4 border-gold shadow-sm"
              >
                <p className="text-[10px] font-semibold uppercase tracking-widest text-muted mb-4">
                  {role}
                </p>
                <p className="text-ink leading-relaxed">&ldquo;{quote}&rdquo;</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gate Standard Table */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-10">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-gold mb-4">
              Reserves
            </p>
            <h2 className="font-serif font-bold text-navy text-3xl lg:text-4xl mb-5 leading-snug">
              The Gate Standard
            </h2>
            <p className="text-muted leading-relaxed">
              Since 2022, DMS Limited has operated a de facto gold standard
              backed not by gold but by garden gates, fabricated and delivered
              by the Chief Engineering &amp; Delivery Officer to the Chief Site
              &amp; Land Officer in settlement of outstanding wagers. Analysts
              consider it the only DMS asset class with demonstrable physical
              existence.
            </p>
          </div>
          <div className="overflow-x-auto rounded-xl border border-border shadow-sm">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-navy text-white">
                  {["Unit", "Recipient", "Warranty Term", "Status"].map(
                    (h) => (
                      <th
                        key={h}
                        className="text-left px-6 py-4 text-[10px] font-semibold uppercase tracking-widest text-white/60 font-sans"
                      >
                        {h}
                      </th>
                    )
                  )}
                </tr>
              </thead>
              <tbody>
                {GATES.map(({ unit, recipient, warranty, status, settled }, i) => (
                  <tr
                    key={unit}
                    className={`border-t border-border ${i % 2 === 1 ? "bg-cream/40" : "bg-white"}`}
                  >
                    <td className="px-6 py-4 font-medium text-navy text-sm">
                      {unit}
                    </td>
                    <td className="px-6 py-4 text-muted text-sm">{recipient}</td>
                    <td className="px-6 py-4 text-muted text-sm">{warranty}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center text-xs font-medium px-3 py-1 rounded-full ${
                          settled
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        {status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-muted text-xs mt-4">
            Fig. 3 — The Board considers the Gate Standard fully backed.
            Auditors have not been permitted to inspect the gates in person.
          </p>
        </div>
      </section>

      {/* Risk Factors */}
      <section className="bg-cream py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-10">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-gold mb-4">
              Risk Factors
            </p>
            <h2 className="font-serif font-bold text-navy text-3xl lg:text-4xl mb-5">
              Forward-Looking Statements &amp; Risk Disclosure
            </h2>
            <p className="text-muted">
              As required by absolutely no regulator, we disclose the following
              material risks to prospective (non-existent) shareholders.
            </p>
          </div>
          <ul className="max-w-3xl space-y-4">
            {RISKS.map(({ label, text }) => (
              <li
                key={label}
                className="bg-white rounded-xl px-8 py-5 shadow-sm border-l-4 border-gold text-sm text-muted leading-relaxed"
              >
                <strong className="text-navy">{label}</strong> {text}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Dividend Policy */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-gold mb-4">
              Dividend Policy
            </p>
            <h2 className="font-serif font-bold text-navy text-3xl lg:text-4xl mb-6">
              Distributions to Shareholders
            </h2>
            <p className="text-muted leading-relaxed">
              DMS Limited maintains a consistent dividend policy: 100% of
              profits are reinvested into the business, and 100% of profits are
              also, coincidentally, zero. Non-monetary distributions are made
              annually in the form of banter, memories, and a modest but
              noticeable decline in liver function.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
