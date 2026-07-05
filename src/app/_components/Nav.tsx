"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/leadership", label: "Leadership" },
  { href: "/services", label: "Services" },
  { href: "/investor-relations", label: "Investor Relations" },
  { href: "/press", label: "Press" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="bg-navy border-b border-navy-light/60 sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        <Link
          href="/"
          className="font-serif font-bold text-xl text-white tracking-tight leading-none"
        >
          DMS{" "}
          <span className="text-gold text-sm font-sans font-semibold">
            Limited
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`text-sm font-medium transition-colors ${
                pathname === href
                  ? "text-gold"
                  : "text-white/60 hover:text-white"
              }`}
            >
              {label}
            </Link>
          ))}
        </div>

        <button
          className="md:hidden flex flex-col justify-center gap-1.5 w-8 h-8 cursor-pointer"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          <span
            className={`block w-5 h-px bg-white transition-all duration-200 ${open ? "rotate-45 translate-y-[7px]" : ""}`}
          />
          <span
            className={`block w-5 h-px bg-white transition-opacity duration-200 ${open ? "opacity-0" : ""}`}
          />
          <span
            className={`block w-5 h-px bg-white transition-all duration-200 ${open ? "-rotate-45 -translate-y-[7px]" : ""}`}
          />
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-navy-light border-t border-navy-light/60 px-6 py-2">
          {LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`block py-3 text-sm font-medium border-b border-white/5 last:border-0 ${
                pathname === href ? "text-gold" : "text-white/60"
              }`}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
