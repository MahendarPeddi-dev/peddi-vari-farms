import { useState } from "react";
import { PRODUCTS } from "../data/products";
import CategoryFilter from "./CategoryFilter";
import ProductCard from "./ProductCard";

export default function ProductGrid() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <section id="products" className="section products-bg">
      <div className="section-inner">
        <span className="section-eyebrow">Fresh from the field</span>
        <h2 className="section-title">Our Products</h2>
        <p className="section-te telugu">మా ఉత్పత్తులు</p>

        <CategoryFilter active={activeCategory} onChange={setActiveCategory} />

        <div className="products-grid">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
