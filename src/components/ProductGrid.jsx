// ─── ProductGrid.jsx ───────────────────────────────────────────
// Products section with category filter + search results grid.

import React, { useState, useMemo } from "react";
import ProductCard from "./ProductCard";
import CategoryFilter from "./CategoryFilter";
import { products } from "../data/products";

export default function ProductGrid({ searchQuery }) {
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered = useMemo(() => {
    let list = products;
    // Category filter
    if (activeCategory !== "all") {
      list = list.filter((p) => p.category === activeCategory);
    }
    // Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.nameTe.includes(q) ||
          p.category.includes(q)
      );
    }
    return list;
  }, [activeCategory, searchQuery]);

  return (
    <section id="products" className="py-16 bg-farm-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Section header ── */}
        <div className="text-center mb-10">
          <span className="inline-block text-farm-green font-semibold text-sm tracking-widest uppercase mb-2">
            🌾 Fresh from the field
          </span>
          <h2 className="font-serif font-bold text-navy text-3xl sm:text-4xl">
            Our <span className="text-farm-green">Products</span>
          </h2>
          <p className="font-telugu text-navy/50 mt-1 text-lg">మా ఉత్పత్తులు</p>
        </div>

        {/* ── Category filter ── */}
        <div className="mb-8">
          <CategoryFilter active={activeCategory} onChange={setActiveCategory} />
        </div>

        {/* ── Grid ── */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {filtered.map((p) => (
              <div key={p.id} className="animate-fade-in">
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-navy/40">
            <p className="text-5xl mb-4">🌾</p>
            <p className="text-lg font-medium">No products found</p>
            <p className="font-telugu text-sm mt-1">ఉత్పత్తులు కనుగొనబడలేదు</p>
            <button
              onClick={() => { setActiveCategory("all"); }}
              className="mt-4 text-sm text-farm-green hover:underline"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
