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
  const [output, setOutput] = useState("Click below to unlock shareholder value.");
  const [key, setKey] = useState(0);

  function generate() {
    setOutput(`${pick(SUBJECTS)} our ${pick(MIDDLES)} ${pick(OBJECTS)}.`);
    setKey((k) => k + 1);
  }

  return (
    <div
      className="relative rounded-2xl p-10 lg:p-14 text-center overflow-hidden max-w-3xl mx-auto"
      style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}
    >
      {/* Corner glow */}
      <div
        className="absolute -top-20 -right-20 w-60 h-60 orb pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(201,162,39,0.12) 0%, transparent 70%)" }}
      />
      <div
        className="absolute -bottom-20 -left-20 w-60 h-60 orb pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(201,162,39,0.08) 0%, transparent 70%)" }}
      />

      <div className="relative z-10">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-gold mb-8">
          DMS Buzzword Engine™
        </p>

        <div className="min-h-20 flex items-center justify-center mb-10">
          <p
            key={key}
            className="text-white text-2xl lg:text-3xl font-serif leading-snug buzzword-reveal"
          >
            {output}
          </p>
        </div>

        <button
          onClick={generate}
          className="btn-gradient btn-shine inline-flex items-center gap-2 px-10 py-4 text-navy font-semibold rounded-xl text-sm cursor-pointer"
        >
          <span className="text-base">⚡</span>
          Generate Synergy
        </button>
      </div>
    </div>
  );
}
