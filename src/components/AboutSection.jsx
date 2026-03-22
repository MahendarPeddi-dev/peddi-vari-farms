// ─── AboutSection.jsx ──────────────────────────────────────────
// Why choose us / about section with feature highlights.

import React from "react";

const features = [
  {
    icon: "🌱",
    title: "100% Organic",
    titleTe: "సంపూర్ణ సేంద్రీయ",
    desc: "Grown without chemicals, pesticides or artificial fertilisers. Pure as nature intended.",
  },
  {
    icon: "🚜",
    title: "Direct from Farm",
    titleTe: "నేరుగా పొలం నుండి",
    desc: "No middlemen, no cold storage delays. Fresh produce picked and delivered same day.",
  },
  {
    icon: "📦",
    title: "Daily Fresh Stock",
    titleTe: "రోజువారీ తాజా",
    desc: "We harvest every morning so you always get the freshest, most nutritious produce.",
  },
  {
    icon: "💬",
    title: "WhatsApp Ordering",
    titleTe: "వాట్సాప్ ద్వారా",
    desc: "Simple, instant ordering via WhatsApp. Just tap, confirm and we deliver!",
  },
  {
    icon: "🏡",
    title: "Village Community",
    titleTe: "గ్రామ సంఘం",
    desc: "Family-owned farm supporting local village farmers and fair-trade practices.",
  },
  {
    icon: "✅",
    title: "Quality Guarantee",
    titleTe: "నాణ్యత హామీ",
    desc: "Not happy? We replace or refund. Your satisfaction is our priority.",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block text-farm-green font-semibold text-sm tracking-widest uppercase mb-2">
            Why Choose Us
          </span>
          <h2 className="font-serif font-bold text-navy text-3xl sm:text-4xl">
            The <span className="text-farm-green">Peddi Vari</span> Promise
          </h2>
          <p className="font-telugu text-navy/50 mt-1 text-lg">పెద్ది వారి హామీ</p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div
              key={i}
              className="group p-6 rounded-2xl border border-navy/8 bg-farm-cream hover:bg-white hover:shadow-card transition-all duration-300 hover:-translate-y-1"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-200">
                {f.icon}
              </div>
              <h3 className="font-serif font-bold text-navy text-lg mb-0.5">{f.title}</h3>
              <p className="font-telugu text-farm-green text-sm mb-2">{f.titleTe}</p>
              <p className="text-navy/60 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>

        {/* Farm story blurb */}
        <div className="mt-16 bg-navy rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-64 h-64 rounded-full bg-farm-green/20 blur-3xl" />
          <div className="relative z-10 max-w-2xl">
            <span className="text-farm-gold font-semibold text-sm tracking-widest uppercase">Our Story</span>
            <h3 className="font-serif font-bold text-2xl sm:text-3xl mt-2 mb-4">
              Three generations of farming excellence
            </h3>
            <p className="text-white/70 leading-relaxed mb-3">
              Peddi Vari Farms has been cultivating the fertile soils of Telangana for over 70 years. What started as a small family plot is now a thriving farm producing the finest vegetables, fruits, and livestock products.
            </p>
            <p className="font-telugu text-white/50 text-sm">
              తెలంగాణ సారవంతమైన నేలలలో మూడు తరాలుగా వ్యవసాయం చేస్తున్న మేము, మీకు అత్యుత్తమ నాణ్యత అందించడానికి కట్టుబడి ఉన్నాము.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
