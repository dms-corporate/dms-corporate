import type { Metadata } from "next";
import Link from "next/link";
import BuzzwordEngine from "./_components/BuzzwordEngine";
import AnimatedSection from "./_components/AnimatedSection";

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
      {/* ── Hero ── */}
      <section
        className="relative min-h-[100svh] flex items-center overflow-hidden"
        style={{
          background:
            "linear-gradient(-45deg, #060f1d, #0b1f3a, #0d2a50, #060f1d)",
          backgroundSize: "400% 400%",
          animation: "gradient-shift 18s ease infinite",
        }}
      >
        {/* Grid overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60'%3E%3Cpath d='M 60 0 L 0 0 0 60' fill='none' stroke='rgba(255,255,255,0.05)' stroke-width='1'/%3E%3C/svg%3E")`,
          }}
        />

        {/* Floating orbs */}
        <div
          className="absolute -top-24 -right-32 w-[600px] h-[600px] orb orb-float pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(201,162,39,0.18) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute bottom-0 -left-40 w-[500px] h-[500px] orb orb-float-slow pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(22,48,90,0.7) 0%, rgba(13,42,80,0.4) 50%, transparent 70%)",
          }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] orb pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(201,162,39,0.04) 0%, transparent 60%)",
          }}
        />

        <div className="relative max-w-7xl mx-auto px-6 py-32 lg:py-40 w-full">
          <AnimatedSection>
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] font-semibold uppercase tracking-widest text-gold border border-gold/25 bg-gold/8 mb-10 backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-gold/60 animate-pulse" />
              NYSE: N/A &nbsp;·&nbsp; Est. Informally &nbsp;·&nbsp; Denia, Spain
            </span>
          </AnimatedSection>

          <AnimatedSection delay={1}>
            <h1 className="font-serif font-bold text-white text-5xl sm:text-6xl lg:text-8xl leading-[1.02] mb-8 max-w-5xl">
              Global Leaders in{" "}
              <span className="gradient-text">Strategic&nbsp;Mental&nbsp;Wellness</span>
              {" "}&amp; Iberian Offsite Optimization™
            </h1>
          </AnimatedSection>

          <AnimatedSection delay={2}>
            <p className="text-lg text-white/55 mb-12 max-w-2xl leading-relaxed">
              DMS Limited is a diversified professional services group delivering
              integrated Legal, Land Survey, Engineering, Design and Mental Spa
              solutions to a portfolio of one (1) client: ourselves.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={3}>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/investor-relations"
                className="btn-gradient btn-shine inline-flex items-center px-8 py-3.5 text-navy font-semibold rounded-lg text-sm"
              >
                View Investor Relations
              </Link>
              <Link
                href="/services"
                className="btn-border-glow inline-flex items-center px-8 py-3.5 border border-white/20 text-white font-semibold rounded-lg text-sm"
              >
                Our Services
              </Link>
            </div>
          </AnimatedSection>
        </div>

        {/* Bottom gradient fade into next section */}
        <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
          style={{ background: "linear-gradient(to bottom, transparent, #0a0a12)" }}
        />
      </section>

      {/* ── Corporate Mission ── */}
      <section
        className="py-28 lg:py-36 noise-overlay"
        style={{ background: "#0a0a12" }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-20">
            <AnimatedSection>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-gold mb-5">
                Corporate Mission
              </p>
            </AnimatedSection>
            <AnimatedSection delay={1}>
              <h2 className="font-serif font-bold text-white text-4xl lg:text-5xl mb-7 leading-tight">
                Optimising Mind, Body and{" "}
                <span className="gradient-text">Group Chat</span> since our
                founding retreat
              </h2>
            </AnimatedSection>
            <AnimatedSection delay={2}>
              <p className="text-white/40 leading-relaxed text-lg">
                DMS Limited (short for <em>Denia Mind Spa</em>) exists to
                formalise what five men already do informally: leave the country,
                drink responsibly-adjacent amounts of beer, and call it
                self-care. We have since incorporated the vibe.
              </p>
            </AnimatedSection>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICE_CARDS.map(({ icon, title, desc }, i) => (
              <AnimatedSection key={title} delay={(i % 4) as 0 | 1 | 2 | 3 | 4}>
                <div className="relative bg-white/[0.04] rounded-2xl p-8 border border-white/8 card-glow h-full overflow-hidden group">
                  {/* Gradient top accent */}
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-gold/60 via-gold to-gold/60 opacity-60 group-hover:opacity-100 transition-opacity duration-300" />
                  {/* Hover background glow */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
                    style={{ background: "radial-gradient(circle at 50% 0%, rgba(201,162,39,0.06) 0%, transparent 70%)" }}
                  />
                  <div className="relative z-10">
                    <div className="w-11 h-11 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center text-gold font-serif font-bold text-base mb-6 flex-shrink-0 transition-all duration-300 group-hover:bg-gold/20 group-hover:border-gold/40">
                      {icon}
                    </div>
                    <h3 className="font-serif font-bold text-white text-lg mb-3">
                      {title}
                    </h3>
                    <p className="text-white/40 text-sm leading-relaxed">{desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section
        className="py-24 lg:py-32 noise-overlay relative overflow-hidden"
        style={{
          background: "linear-gradient(160deg, #060f1d 0%, #0b1f3a 50%, #060f1d 100%)",
        }}
      >
        {/* Decorative orb */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] orb pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(201,162,39,0.06) 0%, transparent 65%)",
          }}
        />

        <div className="relative max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
            {STATS.map(({ value, label }, i) => (
              <AnimatedSection key={label} delay={(i % 4) as 0 | 1 | 2 | 3 | 4}>
                <div className="text-center py-8 lg:py-0 border-b border-white/5 lg:border-b-0 lg:border-r lg:border-white/8 last:border-0">
                  <div className="font-serif font-bold text-gold text-6xl lg:text-7xl xl:text-8xl mb-4 stat-glow leading-none">
                    {value}
                  </div>
                  <div className="text-[11px] uppercase tracking-widest text-white/35 font-semibold">
                    {label}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── Buzzword Engine ── */}
      <section
        className="py-28 lg:py-36"
        style={{ background: "#0a0a12" }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <AnimatedSection>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-gold mb-5">
                Thought Leadership
              </p>
            </AnimatedSection>
            <AnimatedSection delay={1}>
              <h2 className="font-serif font-bold text-white text-4xl lg:text-5xl mb-6 leading-tight">
                Generate Your Own{" "}
                <span className="gradient-text">Corporate Synergy</span>
              </h2>
            </AnimatedSection>
            <AnimatedSection delay={2}>
              <p className="text-white/40 max-w-xl mx-auto leading-relaxed">
                Our proprietary Buzzword Engine™ distills decades of
                consultancy-speak into a single, actionable sentence. Use
                responsibly.
              </p>
            </AnimatedSection>
          </div>
          <AnimatedSection delay={3}>
            <BuzzwordEngine />
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
