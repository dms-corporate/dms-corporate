const ITEMS = [
  "DMS_STOCK",
  "LAST SUCCESSFUL OFFSITE: BENIDORM",
  "ALL STATEMENTS MADE WITHOUT PREJUDICE",
  "Q3 BEER RESERVES EXCEED FORECAST",
  "DANIEL WILSON TELLS THE ERIC DRAVEN STORY AGAIN; SEPT 30 OBSERVED AS OFFICIAL ANNIVERSARY (EST. 2022)",
  "SURVEY DIVISION CONFIRMS BEACH CHAIR TERRITORY UNDISPUTED",
  "ENGINEERING SHIPS ZERO FEATURES, ON TIME, UNDER BUDGET",
  "BOARD VOTES UNANIMOUSLY TO RECONVENE IN DENIA",
  'ANALYSTS DOWNGRADE GROUP CHAT TO "CHAOTIC NEUTRAL"',
  "GATE STANDARD HOLDS FIRM; ENGINEERING DISPUTES FOURTH-UNIT VALUATION",
  'Q3 OUTLOOK DESCRIBED INTERNALLY AS "UNBELIEVABLE, JEFF"',
  "EXECUTIVE TEAM COMPLETES MANDATORY OFFSITE (DENIA)",
  "CEO ROTATION SCHEDULE CONFIRMED FOR NEXT ROUND",
  'MARSHGATE CALLS Q3 RESULTS "OUTRAGEOUS," DECLINES TO ELABORATE',
  "LEGAL DECLINES TO COMMENT, AGAIN",
  "SERVICE LINE EXPANSION APPROVED PENDING BUDGET (THERE IS NO BUDGET)",
  "MENTAL SPA DIVISION REPORTS RECORD Q3 RELAXATION",
  '"STRONG BUY, IF YOU ENJOY BEER" — ANALYST NOTE',
  "DIVIDEND DECLARED, PAYABLE IN BANTER ONLY",
  "GATE STANDARD RESERVE HOLDS AT FOUR UNITS, FIFTH IN NEGOTIATION",
  "NEXT PRESS RELEASE PENDING LEGAL REVIEW (INDEFINITELY)",
  "HEADCOUNT FROZEN AT FIVE (5) SINCE INCEPTION",
  "ALL ENQUIRIES ROUTED THROUGH THE GROUP CHAT",
];

function renderItem(item: string) {
  if (item === "DMS_STOCK") {
    return (
      <>
        DMS <span className="text-gold-light">▲ 420.69</span> (+6.9%)
      </>
    );
  }
  return <>{item}</>;
}

export default function Ticker() {
  const doubled = [...ITEMS, ...ITEMS];
  return (
    <div className="bg-navy overflow-hidden border-b border-navy-light/60 py-2">
      <div
        className="flex whitespace-nowrap font-mono text-xs text-white/70 uppercase tracking-widest"
        style={{ animation: "ticker-scroll 280s linear infinite" }}
      >
        {doubled.map((item, i) => (
          <span key={i} className="mx-8 flex-shrink-0">
            {renderItem(item)}
          </span>
        ))}
      </div>
    </div>
  );
}
