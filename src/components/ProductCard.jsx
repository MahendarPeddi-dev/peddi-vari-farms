import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { cart, addToCart, updateQty } = useCart();
  const qty = cart[product.id]?.qty || 0;

  return (
    <div className="product-card">
      {/* Image */}
      <div className="product-img-wrap">
        <img src={product.img} alt={product.name} loading="lazy" />
        <span className="product-badge">{product.badge}</span>
      </div>

      {/* Body */}
      <div className="product-body">
        <div className="product-name">{product.name}</div>
        <div className="product-te telugu">{product.telugu}</div>
        <div className="product-desc">{product.desc}</div>

        <div className="product-footer">
          <div className="product-price">
            ₹{product.price}
            <span> {product.unit}</span>
          </div>

          {qty === 0 ? (
            <button className="add-btn" onClick={() => addToCart(product)}>
              + Add
            </button>
          ) : (
            <div className="qty-stepper">
              <button className="qty-btn" onClick={() => updateQty(product.id, -1)}>
                −
              </button>
              <span className="qty-num">{qty}</span>
              <button className="qty-btn" onClick={() => updateQty(product.id, 1)}>
                +
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
