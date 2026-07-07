import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Careers",
};

const VACANCIES = [
  {
    role: "Sixth Friend",
    dept: "Executive",
    location: "Denia, Spain",
    status: "Not Hiring",
  },
  {
    role: "Head of Actually Making Money",
    dept: "Finance",
    location: "Remote",
    status: "Not Hiring",
  },
  {
    role: "Designated Driver",
    dept: "Operations",
    location: "Denia, Spain",
    status: "Not Hiring",
  },
  {
    role: "Group Chat Moderator",
    dept: "Trust & Safety",
    location: "Remote",
    status: "Not Hiring",
  },
];

const BENEFITS = [
  {
    title: "Unlimited PTO",
    desc: "Every member is already unemployed for the weekend, by definition. Usage rate: 100%.",
  },
  {
    title: "Annual Offsite",
    desc: "A mandatory, fully-funded (by yourself) retreat to Denia, Spain, every single year.",
  },
  {
    title: "Equity Package",
    desc: "Every founding partner holds an equal, non-transferable, entirely symbolic stake in the company.",
  },
  {
    title: "Flexible Hours",
    desc: "All hours are flexible on account of no fixed hours, roles, or responsibilities existing.",
  },
  {
    title: "Health & Wellness",
    desc: "Comprehensive Mental Spa coverage, subject to Denia availability and flight prices.",
  },
  {
    title: "Referral Bonus",
    desc: "Refer a friend and receive absolutely nothing, but the group chat will consider it.",
  },
  {
    title: "Company Motto",
    desc: '"Lads. Lads. Lads." Recited unironically at check-in, chanted with increasing conviction thereafter.',
  },
  {
    title: "Ground Transportation Policy",
    desc: "Company policy is to substantially overpay every taxi and head inland at the earliest opportunity. Reasons remain under Board review.",
  },
];

export default function CareersPage() {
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
            Join Us
          </p>
          <h1 className="font-serif font-bold text-white text-3xl sm:text-4xl lg:text-5xl mb-6 leading-tight">
            Careers at DMS Limited
          </h1>
          <p className="text-lg text-white/60 max-w-xl leading-relaxed">
            We are always not hiring. Headcount has remained fixed at five (5)
            founding partners since inception, and is expected to remain that
            way indefinitely.
          </p>
        </div>
      </section>

      {/* Vacancies */}
      <section className="bg-cream py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-12">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-gold mb-4">
              Open Positions
            </p>
            <h2 className="font-serif font-bold text-navy text-3xl lg:text-4xl">
              Current Vacancies
            </h2>
          </div>
          <div className="overflow-x-auto rounded-xl border border-border shadow-sm">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-navy">
                  {["Role", "Department", "Location", "Status"].map((h) => (
                    <th
                      key={h}
                      className="text-left px-6 py-4 text-[10px] font-semibold uppercase tracking-widest text-white/60 font-sans"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {VACANCIES.map(({ role, dept, location, status }, i) => (
                  <tr
                    key={role}
                    className={`border-t border-border ${i % 2 === 1 ? "bg-cream/40" : "bg-white"}`}
                  >
                    <td className="px-6 py-4 font-medium text-navy text-sm">
                      {role}
                    </td>
                    <td className="px-6 py-4 text-muted text-sm">{dept}</td>
                    <td className="px-6 py-4 text-muted text-sm">{location}</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center text-xs font-medium px-3 py-1 rounded-full bg-red-50 text-red-600">
                        {status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-14">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-gold mb-4">
              Culture &amp; Benefits
            </p>
            <h2 className="font-serif font-bold text-navy text-3xl lg:text-4xl mb-5">
              Why Work at DMS Limited
            </h2>
            <p className="text-muted">
              Not that you can, but here&rsquo;s what you&rsquo;d be missing.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {BENEFITS.map(({ title, desc }) => (
              <div
                key={title}
                className="bg-cream rounded-xl p-8 border-t-[3px] border-gold hover:shadow-sm transition-shadow"
              >
                <div className="w-8 h-8 rounded-full bg-gold flex items-center justify-center text-navy font-bold text-sm mb-5 flex-shrink-0">
                  ✓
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
