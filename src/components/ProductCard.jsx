// ─── ProductCard.jsx ───────────────────────────────────────────
// Individual product card with image, name, price, and cart button.

import React, { useState } from "react";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart, cartItems } = useCart();
  const [added, setAdded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const cartEntry = cartItems.find((i) => i.id === product.id);
  const qty = cartEntry ? cartEntry.qty : 0;

  const handleAdd = () => {
    if (!product.inStock) return;
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 800);
  };

  // Fallback gradient if image fails
  const fallbackColors = {
    vegetables: "from-green-800 to-green-600",
    fruits:     "from-orange-700 to-yellow-500",
    eggs:       "from-amber-700 to-amber-400",
    poultry:    "from-orange-900 to-orange-600",
    meat:       "from-red-900 to-red-700",
    spices:     "from-red-700 to-orange-500",
  };

  return (
    <div
      className="product-card bg-white rounded-2xl overflow-hidden shadow-card flex flex-col group"
    >
      {/* ── Image ── */}
      <div className="relative overflow-hidden aspect-[4/3] bg-gray-100">
        {!imgError ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={() => setImgError(true)}
            loading="lazy"
          />
        ) : (
          <div className={`w-full h-full bg-gradient-to-br ${fallbackColors[product.category] || "from-gray-700 to-gray-500"} flex items-center justify-center`}>
            <span className="text-5xl">
              {{ vegetables:"🥬", fruits:"🍇", eggs:"🥚", poultry:"🐔", meat:"🥩", spices:"🌶️" }[product.category] || "🌾"}
            </span>
          </div>
        )}

        {/* Badge */}
        {product.badge && (
          <span className="absolute top-2 left-2 bg-farm-green text-white text-[10px] font-semibold px-2 py-0.5 rounded-full tracking-wide">
            {product.badge}
          </span>
        )}

        {/* Out of stock overlay */}
        {!product.inStock && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="bg-white/90 text-navy font-semibold text-sm px-3 py-1 rounded-full">
              Out of Stock
            </span>
          </div>
        )}

        {/* Cart qty indicator */}
        {qty > 0 && (
          <div className="absolute top-2 right-2 bg-farm-gold text-navy text-[11px] font-bold w-6 h-6 rounded-full flex items-center justify-center shadow-md">
            {qty}
          </div>
        )}
      </div>

      {/* ── Details ── */}
      <div className="p-4 flex flex-col flex-1">
        <div className="flex-1">
          <h3 className="font-semibold text-navy text-sm sm:text-base leading-snug">{product.name}</h3>
          <p className="font-telugu text-navy/50 text-xs mt-0.5">{product.nameTe}</p>
        </div>

        <div className="flex items-end justify-between mt-3 gap-2">
          <div>
            <span className="font-bold text-navy text-lg">₹{product.price}</span>
            <span className="text-navy/40 text-xs ml-1">{product.unit}</span>
          </div>

          <button
            onClick={handleAdd}
            disabled={!product.inStock}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all duration-200
              ${!product.inStock
                ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                : added
                  ? "bg-farm-green text-white scale-95"
                  : "bg-navy text-white hover:bg-navy-light active:scale-95"
              }`}
          >
            {added ? (
              <>
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                  <path d="M20 6 9 17l-5-5"/>
                </svg>
                Added!
              </>
            ) : (
              <>
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                  <path d="M12 5v14M5 12h14"/>
                </svg>
                Add
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
