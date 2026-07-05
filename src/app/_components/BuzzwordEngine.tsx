"use client";

import { useState } from "react";

const SUBJECTS = [
  "Leverage",
  "Synergize",
  "Operationalize",
  "Incentivize",
  "Actualize",
  "Democratize",
  "Streamline",
  "Unlock",
  "Monetize",
  "Disrupt",
];
const MIDDLES = [
  "cross-functional",
  "next-gen",
  "hyper-local",
  "beach-adjacent",
  "post-lunch",
  "circadian",
  "peer-to-peer",
  "low-latency",
  "artisanal",
  "blockchain-agnostic",
];
const OBJECTS = [
  "banter pipelines",
  "wellness verticals",
  "Denia synergies",
  "beer KPIs",
  "mind-spa bandwidth",
  "beachfront stakeholder value",
  "liver-adjacent risk",
  "sunset-driven growth",
  "group chat velocity",
  "core friendship equity",
];

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export default function BuzzwordEngine() {
  const [output, setOutput] = useState(
    "Click below to unlock shareholder value."
  );

  return (
    <div className="bg-navy rounded-2xl p-10 text-center border border-gold/20 max-w-2xl mx-auto">
      <p className="text-[10px] font-semibold uppercase tracking-widest text-gold mb-6">
        DMS Buzzword Engine™
      </p>
      <p className="text-white text-xl font-serif leading-snug mb-8 min-h-14 flex items-center justify-center">
        {output}
      </p>
      <button
        onClick={() =>
          setOutput(`${pick(SUBJECTS)} our ${pick(MIDDLES)} ${pick(OBJECTS)}.`)
        }
        className="inline-flex items-center px-8 py-3 bg-gold text-navy font-semibold rounded hover:bg-gold-light transition-colors cursor-pointer"
      >
        Generate Synergy
      </button>
    </div>
  );
}
