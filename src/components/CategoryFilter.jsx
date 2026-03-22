// ─── CategoryFilter.jsx ────────────────────────────────────────
// Horizontal scrollable category pill filter bar.

import React from "react";
import { categories } from "../data/products";

export default function CategoryFilter({ active, onChange }) {
  return (
    <div className="w-full overflow-x-auto pb-2 scrollbar-hide">
      <div className="flex gap-3 min-w-max px-1 py-1">
        {categories.map((cat) => {
          const isActive = active === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => onChange(cat.id)}
              className={`cat-pill flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border transition-all duration-200 whitespace-nowrap
                ${isActive
                  ? "bg-navy text-white border-navy shadow-md scale-105"
                  : "bg-white text-navy/70 border-navy/15 hover:border-navy/40 hover:text-navy"
                }`}
            >
              <span className="text-base">{cat.emoji}</span>
              <span>{cat.label}</span>
              {cat.id !== "all" && (
                <span className="font-telugu text-[11px] opacity-60">{cat.labelTe}</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
