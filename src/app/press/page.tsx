import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Press",
};

const RELEASES = [
  {
    meta: "For Immediate Release — Corporate Archives",
    title:
      "DMS Limited Confirms Benidorm as Last Officially Successful Offsite",
    body: 'Following an internal review, DMS Limited can confirm that Benidorm remains the most recent offsite classified as "fully successful" by the Board, a result widely attributed to Chief Site & Land Officer Jody Litchfield, informally recognised across the group as the Final Boss of Benidorm. Subsequent offsites, including those held in Denia, are variously classified as "successful with learnings," "successful pending Legal review," or "pending Gate Standard settlement." The Board has voted to stop conducting internal reviews.',
    stamp: "Bully",
  },
  {
    meta: "For Immediate Release — Denia Bureau",
    title: "DMS Limited Announces Successful Completion of Annual Offsite",
    body: "DMS Limited today confirmed the successful completion of its flagship annual offsite in Denia, Spain. The five-day engagement delivered against all key objectives, including sun, beer, and the continued strengthening of core interpersonal infrastructure. Legal has confirmed there is nothing further to add.",
    stamp: null,
  },
  {
    meta: "For Immediate Release — Corporate Communications",
    title: 'DMS Limited Formally Incorporates the "Mind Spa" Brand Name',
    body: 'Following extensive internal deliberation (one voice note, four thumbs-up reactions), DMS Limited has formally adopted "Denia Mind Spa" as its founding concept. The company notes this has no clinical basis but "feels right," a sentiment endorsed unanimously by the Executive Leadership Team.',
    stamp: null,
  },
  {
    meta: "For Immediate Release — Investor Relations",
    title: "DMS Limited Reiterates It Is Not, Yet, a Real Company",
    body: "In response to inbound enquiries (none), DMS Limited confirms it has not yet been incorporated with Companies House. The Chief Legal Officer has been assigned this action item. The Chief Legal Officer would like it noted that he was assigned this action item.",
    stamp: null,
  },
  {
    meta: "For Immediate Release — Engineering",
    title: "DMS Limited Launches Corporate Website",
    body: "DMS Limited is proud to announce the launch of dmslimited.com (working title), a fully responsive, deeply unnecessary corporate website. The site includes a live stock ticker, an executive leadership grid, and a proprietary buzzword generator. No user data is collected, mainly because there are no users.",
    stamp: null,
  },
];

export default function PressPage() {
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
            Newsroom
          </p>
          <h1 className="font-serif font-bold text-white text-3xl sm:text-4xl lg:text-5xl mb-6 leading-tight">
            Press Releases
          </h1>
          <p className="text-lg text-white/60 max-w-xl leading-relaxed">
            Official statements from DMS Limited, distributed to a media list
            of nobody.
          </p>
        </div>
      </section>

      {/* Releases */}
      <section className="bg-cream py-20">
        <div className="max-w-4xl mx-auto px-6 space-y-6">
          {RELEASES.map(({ meta, title, body, stamp }) => (
            <article
              key={title}
              className="relative bg-white rounded-xl p-10 border-l-4 border-gold shadow-sm hover:shadow-md transition-shadow overflow-hidden"
            >
              {stamp && (
                <span className="absolute top-8 right-8 rotate-[-13deg] font-serif font-bold text-gold border-2 border-gold/70 px-3 py-1 text-xs uppercase tracking-[0.15em] select-none">
                  {stamp}
                </span>
              )}
              <p className="text-[10px] font-semibold uppercase tracking-widest text-muted mb-4">
                {meta}
              </p>
              <h3 className="font-serif font-bold text-navy text-xl mb-5 leading-snug">
                {title}
              </h3>
              <p className="text-muted text-sm leading-relaxed">{body}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
