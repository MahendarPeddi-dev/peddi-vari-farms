// ─── Header.jsx ────────────────────────────────────────────────
// Sticky top navigation with logo, nav links, search & cart icon.

import React, { useState, useEffect } from "react";
import StampLogo from "./StampLogo";
import { useCart } from "../context/CartContext";

const NAV_LINKS = [
  { label: "Home",     href: "#home"     },
  { label: "Products", href: "#products" },
  { label: "About",    href: "#about"    },
  { label: "Contact",  href: "#contact"  },
];

export default function Header({ onCartOpen, searchQuery, onSearchChange }) {
  const { totalItems } = useCart();
  const [scrolled,     setScrolled]     = useState(false);
  const [mobileOpen,   setMobileOpen]   = useState(false);
  const [searchOpen,   setSearchOpen]   = useState(false);
  const [prevCount,    setPrevCount]    = useState(0);
  const [badgePulse,   setBadgePulse]   = useState(false);

  // Sticky shadow on scroll
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  // Pulse animation when cart changes
  useEffect(() => {
    if (totalItems !== prevCount && totalItems > prevCount) {
      setBadgePulse(true);
      setTimeout(() => setBadgePulse(false), 400);
    }
    setPrevCount(totalItems);
  }, [totalItems]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-navy transition-shadow duration-300 ${
        scrolled ? "shadow-[0_4px_24px_rgba(0,0,0,0.35)]" : ""
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">

          {/* ── Logo ── */}
          <a href="#home" className="flex items-center gap-3 group">
            <StampLogo size="sm" />
            <div className="hidden sm:flex flex-col leading-none">
              <span className="font-serif text-white font-bold text-lg tracking-wide">
                <span className="text-farm-gold">PEDDI</span> VARI FARMS
              </span>
              <span className="text-farm-gold/70 text-[10px] font-telugu tracking-wide">
                మా పొలం నుండి మీ ఇంటికి
              </span>
            </div>
          </a>

          {/* ── Desktop Nav ── */}
          <nav className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="text-white/80 hover:text-farm-gold text-sm font-medium tracking-wide transition-colors duration-200"
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* ── Actions ── */}
          <div className="flex items-center gap-3">
            {/* Search toggle */}
            <button
              onClick={() => { setSearchOpen(!searchOpen); }}
              className="p-2 text-white/70 hover:text-farm-gold transition-colors"
              aria-label="Search"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
              </svg>
            </button>

            {/* Cart button */}
            <button
              onClick={onCartOpen}
              className="relative p-2 text-white/70 hover:text-farm-gold transition-colors"
              aria-label="Cart"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
              {totalItems > 0 && (
                <span
                  className={`absolute -top-0.5 -right-0.5 bg-farm-gold text-navy text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center ${badgePulse ? "cart-badge" : ""}`}
                >
                  {totalItems}
                </span>
              )}
            </button>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 text-white/70 hover:text-farm-gold transition-colors"
              aria-label="Menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                {mobileOpen
                  ? <path d="M18 6 6 18M6 6l12 12"/>
                  : <path d="M3 12h18M3 6h18M3 18h18"/>}
              </svg>
            </button>
          </div>
        </div>

        {/* ── Search bar (expanded) ── */}
        {searchOpen && (
          <div className="pb-3 animate-slide-up">
            <input
              type="text"
              placeholder="Search products, vegetables, fruits… / ఉత్పత్తులు వెతకండి"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full bg-navy-light border border-white/20 rounded-full px-5 py-2.5 text-white placeholder-white/40 text-sm focus:outline-none focus:border-farm-gold/60"
              autoFocus
            />
          </div>
        )}

        {/* ── Mobile Nav ── */}
        {mobileOpen && (
          <nav className="md:hidden border-t border-white/10 py-3 space-y-1 animate-fade-in">
            {NAV_LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setMobileOpen(false)}
                className="block text-white/80 hover:text-farm-gold hover:bg-navy-light px-4 py-2 rounded-lg text-sm font-medium transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
