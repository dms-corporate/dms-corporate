"use client";

import { useState, useEffect } from "react";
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
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handler, { passive: true });
    handler();
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500 ${
        scrolled ? "nav-glass" : "bg-navy-deep/90 border-b border-white/5"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        <Link href="/" className="flex items-baseline gap-1.5 group">
          <span className="font-serif font-bold text-xl text-white tracking-tight leading-none transition-opacity duration-200 group-hover:opacity-80">
            DMS
          </span>
          <span className="text-gold text-sm font-sans font-semibold tracking-wide">
            Limited
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-7">
          {LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`relative text-sm font-medium transition-colors duration-200 nav-link-underline ${
                pathname === href
                  ? "text-gold active"
                  : "text-white/55 hover:text-white"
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

      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-navy-deep/95 backdrop-blur-lg border-t border-white/8 px-6 py-2">
          {LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`block py-3 text-sm font-medium border-b border-white/5 last:border-0 transition-colors duration-200 ${
                pathname === href ? "text-gold" : "text-white/55 hover:text-white"
              }`}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
