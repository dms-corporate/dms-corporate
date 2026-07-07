// DMS Limited — corporate buzzword synergy generator
const BUZZ_SUBJECTS = [
  "Leverage", "Synergize", "Operationalize", "Incentivize", "Actualize",
  "Democratize", "Streamline", "Unlock", "Monetize", "Disrupt"
];
const BUZZ_MIDDLES = [
  "cross-functional", "next-gen", "hyper-local", "beach-adjacent",
  "post-lunch", "circadian", "peer-to-peer", "low-latency", "artisanal",
  "blockchain-agnostic"
];
const BUZZ_OBJECTS = [
  "banter pipelines", "wellness verticals", "Denia synergies", "beer KPIs",
  "mind-spa bandwidth", "beachfront stakeholder value", "liver-adjacent risk",
  "sunset-driven growth", "group chat velocity", "core friendship equity"
];

function generateBuzzword() {
  const s = BUZZ_SUBJECTS[Math.floor(Math.random() * BUZZ_SUBJECTS.length)];
  const m = BUZZ_MIDDLES[Math.floor(Math.random() * BUZZ_MIDDLES.length)];
  const o = BUZZ_OBJECTS[Math.floor(Math.random() * BUZZ_OBJECTS.length)];
  return `${s} our ${m} ${o}.`;
}

document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("buzzword-btn");
  const out = document.getElementById("buzzword-output");
  if (btn && out) {
    btn.addEventListener("click", () => {
      out.textContent = generateBuzzword();
    });
  }

  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("is-open");
      navToggle.classList.toggle("is-active", isOpen);
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        navToggle.classList.remove("is-active");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }
});
