import type { Metadata } from "next";
import Link from "next/link";
import BuzzwordEngine from "./_components/BuzzwordEngine";

export const metadata: Metadata = {
  title: "DMS Limited — Global Leaders in Strategic Wellness",
};

const SERVICE_CARDS = [
  {
    icon: "L",
    title: "Legal",
    desc: "Full-service advisory ensuring all group decisions are technically defensible, if not advisable.",
  },
  {
    icon: "S",
    title: "Survey",
    desc: "Precision garden-gate boundary assessment and valuation. Zero disputes upheld on appeal.",
  },
  {
    icon: "E",
    title: "Engineering",
    desc: "Robust, scalable infrastructure for a company with no product, no revenue, and no regrets.",
  },
  {
    icon: "D",
    title: "Design",
    desc: "Best-in-class brand identity for an organisation whose logo appears exclusively on WhatsApp.",
  },
];

const STATS = [
  { value: "5", label: "Founding Partners" },
  { value: "0", label: "Actual Revenue Streams" },
  { value: "∞", label: "Synergy Generated" },
  { value: "100%", label: "Denia Attendance Rate" },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section
        className="py-28 lg:py-36"
        style={{
          background: "linear-gradient(135deg, #0b1f3a 0%, #16305a 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-gold/70 mb-8">
            NYSE: N/A &nbsp;•&nbsp; Est. Informally &nbsp;•&nbsp; Registered
            Office: Denia, Spain
          </p>
          <h1 className="font-serif font-bold text-white text-4xl sm:text-5xl lg:text-7xl leading-[1.05] mb-8 max-w-5xl">
            Global Leaders in Strategic&nbsp;Mental&nbsp;Wellness &amp; Iberian
            Offsite Optimization™
          </h1>
          <p className="text-lg text-white/60 mb-12 max-w-2xl leading-relaxed">
            DMS Limited is a diversified professional services group delivering
            integrated Legal, Land Survey, Engineering, Design and Mental Spa
            solutions to a portfolio of one (1) client: ourselves.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/investor-relations"
              className="inline-flex items-center px-8 py-3.5 bg-gold text-navy font-semibold rounded hover:bg-gold-light transition-colors text-sm"
            >
              View Investor Relations
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center px-8 py-3.5 border border-white/25 text-white font-semibold rounded hover:bg-white/10 transition-colors text-sm"
            >
              Our Services
            </Link>
          </div>
        </div>
      </section>

      {/* Corporate Mission */}
      <section className="bg-cream py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-16">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-gold mb-4">
              Corporate Mission
            </p>
            <h2 className="font-serif font-bold text-navy text-3xl lg:text-4xl mb-6 leading-snug">
              Optimising Mind, Body and Group Chat since our founding retreat
            </h2>
            <p className="text-muted leading-relaxed">
              DMS Limited (short for <em>Denia Mind Spa</em>) exists to
              formalise what five men already do informally: leave the country,
              drink responsibly-adjacent amounts of beer, and call it self-care.
              We have since incorporated the vibe.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICE_CARDS.map(({ icon, title, desc }) => (
              <div
                key={title}
                className="bg-white rounded-xl p-8 border-t-[3px] border-gold shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-11 h-11 rounded-full bg-navy flex items-center justify-center text-gold font-serif font-bold text-base mb-5 flex-shrink-0">
                  {icon}
                </div>
                <h3 className="font-serif font-bold text-navy text-lg mb-3">
                  {title}
                </h3>
                <p className="text-muted text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section
        className="py-20"
        style={{
          background: "linear-gradient(135deg, #0b1f3a 0%, #16305a 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 text-center">
            {STATS.map(({ value, label }) => (
              <div key={label}>
                <div className="font-serif font-bold text-gold text-5xl lg:text-6xl mb-3">
                  {value}
                </div>
                <div className="text-xs uppercase tracking-wider text-white/50">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Buzzword Engine */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-gold mb-4">
              Thought Leadership
            </p>
            <h2 className="font-serif font-bold text-navy text-3xl lg:text-4xl mb-5">
              Generate Your Own Corporate Synergy
            </h2>
            <p className="text-muted max-w-xl mx-auto leading-relaxed">
              Our proprietary Buzzword Engine™ distills decades of
              consultancy-speak into a single, actionable sentence. Use
              responsibly.
            </p>
          </div>
          <BuzzwordEngine />
        </div>
      </section>
    </>
  );
}
