import { useCart } from "../context/CartContext";
import { CloseIcon, WhatsAppIcon } from "./icons";

export default function CartDrawer() {
  const {
    cartItems,
    cartTotal,
    cartOpen,
    setCartOpen,
    updateQty,
    placeWhatsAppOrder,
  } = useCart();

  if (!cartOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div className="cart-overlay" onClick={() => setCartOpen(false)} />

      {/* Sidebar */}
      <div className="cart-sidebar">
        {/* Header */}
        <div className="cart-header">
          <div>
            <div className="cart-title">🛒 Your Cart</div>
            <div className="telugu" style={{ fontSize: 13 }}>
              మీ కార్ట్
            </div>
          </div>
          <button className="close-btn" onClick={() => setCartOpen(false)}>
            <CloseIcon />
          </button>
        </div>

        {/* Items */}
        <div className="cart-body">
          {cartItems.length === 0 ? (
            <div className="cart-empty">
              <div className="cart-empty-icon">🛒</div>
              <p>
                Your cart is empty
                <br />
                <span className="telugu">కార్ట్ ఖాళీగా ఉంది</span>
              </p>
              <button
                className="btn-primary"
                onClick={() => setCartOpen(false)}
              >
                Start Shopping
              </button>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <img
                  src={item.img}
                  alt={item.name}
                  className="cart-item-img"
                />
                <div className="cart-item-info">
                  <div className="cart-item-name">{item.name}</div>
                  <div className="cart-item-te telugu">{item.telugu}</div>
                  <div className="cart-item-price">
                    ₹{item.price} {item.unit}
                  </div>
                  <div className="cart-item-actions">
                    <div className="qty-stepper">
                      <button
                        className="qty-btn"
                        onClick={() => updateQty(item.id, -1)}
                      >
                        −
                      </button>
                      <span className="qty-num">{item.qty}</span>
                      <button
                        className="qty-btn"
                        onClick={() => updateQty(item.id, 1)}
                      >
                        +
                      </button>
                    </div>
                    <button
                      className="remove-btn"
                      onClick={() => updateQty(item.id, -item.qty)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="cart-footer">
            <div className="cart-subtotal">
              <span>Total</span>
              <span>₹{cartTotal}</span>
            </div>
            <button className="cart-whatsapp-btn" onClick={placeWhatsAppOrder}>
              <WhatsAppIcon /> Order via WhatsApp
            </button>
            <p
              style={{
                textAlign: "center",
                fontSize: 12,
                color: "var(--gray-400)",
                marginTop: 10,
              }}
            >
              Free delivery within 10km · Order before 9AM
            </p>
          </div>
        )}
      </div>
    </>
  );
}
