// ─── Hero.jsx ──────────────────────────────────────────────────
// Full-screen hero section with brand messaging and CTA.

import React from "react";
import StampLogo from "./StampLogo";

export default function Hero({ onShopNow }) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden hero-grain"
      style={{
        background: "linear-gradient(135deg, #0d1f38 0%, #1a2e4f 45%, #1b5e20 100%)",
      }}
    >
      {/* ── Decorative circles ── */}
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-farm-green/10 blur-3xl" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-navy/40 blur-3xl" />
      <div className="absolute top-1/3 right-1/4 w-64 h-64 rounded-full bg-farm-gold/5 blur-2xl" />

      {/* ── Dotted pattern overlay ── */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative z-10 text-center px-4 sm:px-8 max-w-4xl mx-auto">
        {/* Stamp Logo – large */}
        <div className="flex justify-center mb-8 animate-fade-in">
          <StampLogo size="lg" />
        </div>

        {/* Brand name */}
        <h1
          className="font-serif text-white font-extrabold leading-tight mb-3 animate-slide-up"
          style={{ fontSize: "clamp(2.4rem, 7vw, 5rem)", animationDelay: "0.1s" }}
        >
          <span className="text-farm-gold">PEDDI</span>{" "}
          <span className="text-white">VARI</span>{" "}
          <span className="text-white/90">FARMS</span>
        </h1>

        {/* Telugu tagline */}
        <p
          className="font-telugu text-farm-gold/90 text-xl sm:text-2xl mb-2 animate-slide-up"
          style={{ animationDelay: "0.2s" }}
        >
          మా పొలం నుండి మీ ఇంటికి
        </p>
        <p
          className="text-white/60 text-base sm:text-lg font-light animate-slide-up"
          style={{ animationDelay: "0.25s" }}
        >
          From our farm to your home
        </p>

        {/* Divider */}
        <div className="flex items-center justify-center gap-3 my-6 animate-fade-in" style={{ animationDelay: "0.3s" }}>
          <div className="h-px w-20 bg-farm-gold/40" />
          <span className="text-farm-gold/60 text-lg">✦</span>
          <div className="h-px w-20 bg-farm-gold/40" />
        </div>

        {/* Tagline */}
        <p
          className="text-white/70 text-base sm:text-lg max-w-xl mx-auto leading-relaxed mb-8 animate-slide-up"
          style={{ animationDelay: "0.35s" }}
        >
          100% natural, farm-fresh produce — vegetables, fruits, eggs, poultry, meat & spices delivered straight from our village fields.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap gap-4 justify-center animate-slide-up" style={{ animationDelay: "0.45s" }}>
          <button
            onClick={onShopNow}
            className="bg-farm-gold text-navy font-bold px-8 py-3.5 rounded-full text-sm tracking-wide hover:bg-yellow-400 transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:scale-95"
          >
            🛒 Shop Now / కొనండి
          </button>
          <a
            href="#about"
            className="border border-white/30 text-white/80 font-medium px-8 py-3.5 rounded-full text-sm tracking-wide hover:border-farm-gold hover:text-farm-gold transition-all duration-200"
          >
            Learn More
          </a>
        </div>

        {/* Trust badges */}
        <div
          className="mt-12 flex flex-wrap justify-center gap-6 text-white/50 text-xs font-medium tracking-widest uppercase animate-fade-in"
          style={{ animationDelay: "0.55s" }}
        >
          {["🌱 100% Organic", "🚜 Direct from Farm", "📦 Fresh Daily", "✅ No Middlemen"].map((b) => (
            <span key={b} className="hover:text-farm-gold/80 transition-colors">{b}</span>
          ))}
        </div>
      </div>

      {/* ── Scroll indicator ── */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/30 animate-bounce">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
          <path d="m19 9-7 7-7-7"/>
        </svg>
      </div>
    </section>
  );
}
