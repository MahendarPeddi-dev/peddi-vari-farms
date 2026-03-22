// ─── CartDrawer.jsx ────────────────────────────────────────────
// Slide-in right cart drawer with item list, totals, and WhatsApp checkout.

import React from "react";
import { useCart } from "../context/CartContext";

// Build a WhatsApp pre-filled message with the order details
function buildWhatsAppURL(cartItems, totalPrice) {
  const lines = cartItems
    .map((i) => `  • ${i.name} (${i.nameTe}) × ${i.qty} — ₹${i.price * i.qty}`)
    .join("\n");
  const msg = `Hello Peddi Vari Farms! 🌾\n\nI would like to place an order:\n\n${lines}\n\n*Total: ₹${totalPrice}*\n\nPlease confirm availability. Thank you!`;
  return `https://wa.me/919999999999?text=${encodeURIComponent(msg)}`;
}

export default function CartDrawer({ open, onClose }) {
  const { cartItems, removeFromCart, addToCart, deleteFromCart, clearCart, totalItems, totalPrice } = useCart();

  const handleCheckout = () => {
    if (cartItems.length === 0) return;
    const url = buildWhatsAppURL(cartItems, totalPrice);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      {/* Backdrop */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-50 backdrop-blur-sm"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <aside
        className={`fixed top-0 right-0 h-full w-full sm:w-96 bg-white z-50 flex flex-col shadow-2xl transition-transform duration-300 ease-in-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 bg-navy text-white">
          <div>
            <h2 className="font-serif font-bold text-lg">
              🛒 Your Cart
            </h2>
            <p className="text-white/50 text-xs font-telugu">మీ కార్ట్</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path d="M18 6 6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        {/* Item count badge */}
        {totalItems > 0 && (
          <div className="bg-farm-green-pale px-5 py-2 text-farm-green text-xs font-medium border-b border-farm-green/10">
            {totalItems} item{totalItems > 1 ? "s" : ""} in cart
          </div>
        )}

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-navy/40 py-20">
              <span className="text-6xl mb-4">🛒</span>
              <p className="font-medium text-base">Your cart is empty</p>
              <p className="font-telugu text-sm mt-1">కార్ట్ ఖాళీగా ఉంది</p>
              <button
                onClick={onClose}
                className="mt-6 text-sm text-navy underline"
              >
                Continue Shopping →
              </button>
            </div>
          ) : (
            cartItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3 p-3 bg-farm-cream rounded-xl border border-navy/5"
              >
                {/* Image */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-14 h-14 rounded-lg object-cover flex-shrink-0 bg-gray-100"
                  onError={(e) => { e.target.style.display = "none"; }}
                />

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-navy text-sm leading-snug truncate">{item.name}</p>
                  <p className="font-telugu text-navy/40 text-xs">{item.nameTe}</p>
                  <p className="text-navy/60 text-xs mt-0.5">₹{item.price} {item.unit}</p>
                </div>

                {/* Qty controls */}
                <div className="flex flex-col items-end gap-1.5">
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="w-6 h-6 rounded-full bg-navy/10 text-navy flex items-center justify-center text-xs hover:bg-navy/20 transition-colors"
                    >
                      –
                    </button>
                    <span className="w-6 text-center text-sm font-bold text-navy">{item.qty}</span>
                    <button
                      onClick={() => addToCart(item)}
                      className="w-6 h-6 rounded-full bg-navy text-white flex items-center justify-center text-xs hover:bg-navy-light transition-colors"
                    >
                      +
                    </button>
                  </div>
                  <p className="font-bold text-navy text-sm">₹{item.price * item.qty}</p>
                  <button
                    onClick={() => deleteFromCart(item.id)}
                    className="text-red-400 hover:text-red-600 transition-colors"
                    aria-label="Remove item"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>
                    </svg>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer / Checkout */}
        {cartItems.length > 0 && (
          <div className="border-t border-navy/10 px-5 py-4 bg-white space-y-3">
            {/* Subtotal */}
            <div className="flex justify-between text-sm text-navy/60">
              <span>Subtotal</span>
              <span>₹{totalPrice}</span>
            </div>
            <div className="flex justify-between font-bold text-navy text-base">
              <span>Total Amount</span>
              <span className="text-farm-green text-lg">₹{totalPrice}</span>
            </div>

            {/* WhatsApp Checkout */}
            <button
              onClick={handleCheckout}
              className="w-full flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#20c05a] text-white font-bold py-3.5 rounded-xl transition-all duration-200 active:scale-95 shadow-md"
            >
              {/* WhatsApp icon */}
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Order via WhatsApp
            </button>

            <button
              onClick={clearCart}
              className="w-full text-xs text-navy/40 hover:text-red-400 transition-colors py-1"
            >
              Clear cart
            </button>

            <p className="text-center text-[10px] text-navy/30 leading-snug">
              Clicking "Order via WhatsApp" will open WhatsApp with your order pre-filled. Our team will confirm availability & delivery.
            </p>
          </div>
        )}
      </aside>
    </>
  );
}
