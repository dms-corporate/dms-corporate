import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
};

const SERVICES = [
  {
    num: "01",
    title: "Legal Advisory",
    desc: "Comprehensive counsel on all matters arising from group decisions, including but not limited to: villa bookings, restaurant bill splitting, and the ongoing valuation dispute over Gate Standard settlements. Advice is verbal, non-binding, and delivered exclusively over drinks.",
    featured: false,
  },
  {
    num: "02",
    title: "Land & Boundary Survey",
    desc: "Precision surveying services covering beach territory acquisition, sun-lounger boundary disputes, and shade allocation modelling. Our Chief Survey Officer has never lost an appeal, largely because there is no appeals process.",
    featured: false,
  },
  {
    num: "03",
    title: "Engineering & Digital Infrastructure",
    desc: 'End-to-end software and systems engineering, powering this very website and, eventually, whatever else the group decides needs "an app for that." Also responsible for all Gate Standard fabrication and delivery, currently four units deep with a fifth in dispute. Uptime guaranteed for the duration of the trip only.',
    featured: false,
  },
  {
    num: "04",
    title: "Brand & Creative Design",
    desc: "Full brand identity, visual systems, and taste-arbitration services. All design decisions are final, non-negotiable, and occasionally vetoed the following morning.",
    featured: false,
  },
  {
    num: "05",
    title: "Mental Spa Retreats — Denia Division",
    desc: "Our flagship and only genuinely profitable-in-spirit offering. A clinically unproven, anecdotally essential wellness programme combining sun, beer, and sustained male friendship. Delivered annually, on location, in Denia. Results not guaranteed but attendance is mandatory.",
    featured: true,
  },
];

const PHASES = [
  {
    num: "1",
    title: "Convene",
    desc: "The group chat reaches quorum (three replies within 24 hours).",
  },
  {
    num: "2",
    title: "Deliberate",
    desc: "Legal is consulted. Legal is ignored.",
  },
  {
    num: "3",
    title: "Deploy",
    desc: "Flights are booked, usually by the person least equipped to organise anything.",
  },
  {
    num: "4",
    title: "Debrief",
    desc: "A full post-mortem is conducted, typically on the flight home, under duress.",
  },
];

export default function ServicesPage() {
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
            What We Do
          </p>
          <h1 className="font-serif font-bold text-white text-3xl sm:text-4xl lg:text-5xl mb-6 leading-tight">
            Our Service Lines
          </h1>
          <p className="text-lg text-white/60 max-w-xl leading-relaxed">
            A fully integrated, vertically siloed portfolio of professional
            services, delivered exclusively to internal stakeholders.
          </p>
        </div>
      </section>

      {/* Services grid */}
      <section className="bg-cream py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SERVICES.filter((s) => !s.featured).map(
              ({ num, title, desc }) => (
                <div
                  key={num}
                  className="bg-white rounded-xl p-8 border-t-[3px] border-gold shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="w-11 h-11 rounded-full bg-navy flex items-center justify-center text-gold font-mono font-bold text-sm mb-5">
                    {num}
                  </div>
                  <h3 className="font-serif font-bold text-navy text-xl mb-3">
                    {title}
                  </h3>
                  <p className="text-muted text-sm leading-relaxed">{desc}</p>
                </div>
              )
            )}
            {/* Featured service — full width */}
            {SERVICES.filter((s) => s.featured).map(({ num, title, desc }) => (
              <div
                key={num}
                className="md:col-span-2 bg-white rounded-xl p-8 border-l-4 border-gold shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-start gap-6">
                  <div className="w-11 h-11 rounded-full bg-navy flex items-center justify-center text-gold font-mono font-bold text-sm flex-shrink-0">
                    {num}
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-navy text-xl mb-3">
                      {title}
                    </h3>
                    <p className="text-muted text-sm leading-relaxed">{desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery framework */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-14">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-gold mb-4">
              Methodology
            </p>
            <h2 className="font-serif font-bold text-navy text-3xl lg:text-4xl mb-5">
              Our Delivery Framework
            </h2>
            <p className="text-muted leading-relaxed">
              Every DMS engagement follows a rigorous, four-phase methodology
              developed over several holidays.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PHASES.map(({ num, title, desc }) => (
              <div
                key={num}
                className="bg-cream rounded-xl p-8 border-t-[3px] border-gold hover:shadow-sm transition-shadow"
              >
                <div className="w-11 h-11 rounded-full bg-navy flex items-center justify-center text-gold font-serif font-bold text-base mb-5">
                  {num}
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
    </>
  );
}
