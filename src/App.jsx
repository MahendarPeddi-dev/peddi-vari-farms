// ─── App.jsx ───────────────────────────────────────────────────
// Root component – wires together all sections with shared state.

import React, { useState } from "react";
import { CartProvider } from "./context/CartContext";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ProductGrid from "./components/ProductGrid";
import AboutSection from "./components/AboutSection";
import CartDrawer from "./components/CartDrawer";
import Footer from "./components/Footer";

export default function App() {
  const [cartOpen,     setCartOpen]     = useState(false);
  const [searchQuery,  setSearchQuery]  = useState("");

  const scrollToProducts = () => {
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <CartProvider>
      {/* Sticky header */}
      <Header
        onCartOpen={() => setCartOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* Main content – padded for fixed header height */}
      <main className="pt-16 lg:pt-20">
        <Hero onShopNow={scrollToProducts} />
        <ProductGrid searchQuery={searchQuery} />
        <AboutSection />
      </main>

      <Footer />

      {/* Slide-in cart drawer */}
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </CartProvider>
  );
}
