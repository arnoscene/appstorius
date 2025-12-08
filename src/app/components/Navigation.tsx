"use client";

import { useState, useEffect } from "react";

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "hud-panel py-3" : "py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-center">
        <div className="hidden md:flex items-center gap-3 text-[11px] uppercase tracking-widest">
          <a href="#" className="text-[--color-hud-blue] hover:hud-glow transition-all">Home</a>
          <span className="text-[--color-hud-blue]/30">/</span>
          <a href="#" className="text-[--color-hud-blue]/50 hover:hud-glow transition-all">Projects</a>
          <span className="text-[--color-hud-blue]/30">/</span>
          <a href="mailto:hello@appstorius.com" className="text-[--color-hud-gold] hover:hud-glow-gold transition-all">Contact</a>
        </div>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden hud-glow text-xl"
        >
          {mobileMenuOpen ? "✕" : "☰"}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden hud-panel mt-2 mx-4 p-4 rounded-lg">
          <a href="#" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-[--color-hud-blue] text-sm uppercase tracking-widest">
            Home
          </a>
          <a href="#" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-[--color-hud-blue]/60 text-sm uppercase tracking-widest">
            Projects
          </a>
          <a href="mailto:hello@appstorius.com" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-[--color-hud-gold] text-sm uppercase tracking-widest">
            Contact
          </a>
        </div>
      )}
    </nav>
  );
}
