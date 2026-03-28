import { createContext, useContext, useState } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useState({});
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState("");

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  };

  const addToCart = (product) => {
    setCart((prev) => ({
      ...prev,
      [product.id]: { ...product, qty: (prev[product.id]?.qty || 0) + 1 },
    }));
    showToast("✓ Added to cart! / కార్ట్‌కు జోడించబడింది");
  };

  const updateQty = (id, delta) => {
    setCart((prev) => {
      const newQty = (prev[id]?.qty || 0) + delta;
      if (newQty <= 0) {
        const next = { ...prev };
        delete next[id];
        return next;
      }
      return { ...prev, [id]: { ...prev[id], qty: newQty } };
    });
  };

  const cartItems = Object.values(cart);
  const cartCount = cartItems.reduce((s, i) => s + i.qty, 0);
  const cartTotal = cartItems.reduce((s, i) => s + i.qty * i.price, 0);

  const placeWhatsAppOrder = () => {
    const lines = cartItems
      .map((i) => `${i.name} x${i.qty} = ₹${i.qty * i.price}`)
      .join("\n");
    const msg = `Hello Peddi Vari Farms! I'd like to order:\n\n${lines}\n\nTotal: ₹${cartTotal}`;
    window.open(`https://wa.me/919999999999?text=${encodeURIComponent(msg)}`);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        cartItems,
        cartCount,
        cartTotal,
        cartOpen,
        setCartOpen,
        toast,
        addToCart,
        updateQty,
        placeWhatsAppOrder,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
