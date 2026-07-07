import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Leadership",
};

const EXECUTIVES = [
  {
    initials: "PM",
    name: "Paul Marsh",
    title: "Chief Legal Officer",
    bio: 'Provides full-spectrum legal cover for decisions already made, without prejudice. Maintains that everything discussed on the trip is "privileged" even when it definitely was not. Known throughout the group as "Marshgate," on account of a habit of responding to any adverse ruling, board vote, or bar tab with a single, escalating word: "Outrageous!"',
    tags: ["Without Prejudice", "Contract Law", "Marshgate"],
  },
  {
    initials: "JL",
    name: "Jody Litchfield",
    title: "Chief Site & Land Officer",
    bio: 'By day, Site Manager. Widely recognised within the group as the Final Boss of Benidorm, a title earned rather than given. Also handles precision measurement of beach territory, sun-lounger allocation, and the exact distance to the nearest bar. Never once been overruled. Sole holder of the company\'s only hard asset reserve: four Badger-built garden gates, each carrying a minimum 50-year warranty. Addresses colleagues, clients, and the Board indiscriminately as "cocker."',
    tags: ["Final Boss: Benidorm", "Boundary Disputes", "Gate Standard Reserve"],
  },
  {
    initials: "AF",
    name: "Adam Fennelly",
    title: "Chief Technology Officer",
    bio: "Senior Site Reliability Engineer by trade, which mostly transfers directly. Built this website. Owns the group chat's technical infrastructure, including the group photo album nobody else can figure out how to upload to. Responds to Adam, Feno, or CTO, in ascending order of formality.",
    tags: ["Site Reliability", "WhatsApp Admin", "Uptime: 100%"],
  },
  {
    initials: "JB",
    name: "Jonathan Badger",
    title: "Chief Engineering & Delivery Officer",
    bio: "Senior Project Manager overseeing Project Engineering and Project Management. Reviews all trip itineraries, and the CTO's pull requests, with the same energy as reviewing a restaurant bill. Personally underwrites the company's de facto currency, the Gate Standard, having lost enough bets to the Chief Site & Land Officer to owe him four garden gates, built and delivered in lieu of cash. A fifth is under active negotiation.",
    tags: ["Project Engineering", "Project Management", "Gate Standard"],
  },
  {
    initials: "DW",
    name: "Daniel Wilson",
    title: "Chief Design Officer",
    bio: 'Head of Website Administration and, per his own job title, the Box Resizing Dept. Operating philosophy, stated on the record: "Pretend it takes 4 days when it\'s a 30 second job. Do it same day and take a load of credit." Sole authority on brand identity, colour palette, and whether the logo looks "too corporate" or "not corporate enough." Correct on both counts. Delivers an unscheduled annual keynote, The Eric Draven Story (est. September 2022), timing and audience consent still being workshopped.',
    tags: ["Website Administration", "Box Resizing", "Taste"],
  },
  {
    initials: "CEO",
    name: "Office of the CEO",
    title: "Chief Executive Officer (Rotating)",
    bio: "The Chief Executive title rotates automatically to whoever last bought a round of drinks. Term limits are enforced by the group chat, informally, and often retroactively.",
    tags: ["Strategic Vision", "Round-Buying", "Term: Until Empty Glass"],
  },
];

export default function LeadershipPage() {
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
            Governance
          </p>
          <h1 className="font-serif font-bold text-white text-3xl sm:text-4xl lg:text-5xl mb-6 leading-tight">
            Executive Leadership Team
          </h1>
          <p className="text-lg text-white/60 max-w-xl leading-relaxed">
            Five founding partners. One shared liver&rsquo;s worth of goodwill.
            Zero external hires.
          </p>
        </div>
      </section>

      {/* Executives */}
      <section className="bg-cream py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {EXECUTIVES.map(({ initials, name, title, bio, tags }) => (
              <div
                key={name}
                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <div
                  className="px-8 py-6 flex items-center gap-5"
                  style={{
                    background:
                      "linear-gradient(135deg, #0b1f3a 0%, #16305a 100%)",
                  }}
                >
                  <div className="w-14 h-14 rounded-full bg-gold flex items-center justify-center text-navy font-serif font-bold text-base flex-shrink-0">
                    {initials}
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-white text-lg leading-tight">
                      {name}
                    </h3>
                    <p className="text-gold/80 text-xs mt-0.5">{title}</p>
                  </div>
                </div>
                <div className="p-8">
                  <p className="text-muted text-sm leading-relaxed mb-6">
                    {bio}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-medium px-3 py-1 bg-cream text-navy rounded-full border border-border"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
