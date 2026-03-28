import { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";
import { CartIcon, WhatsAppIcon, MenuIcon } from "./icons";
import StampLogo from "./StampLogo";

export default function Header() {
  const { cartCount, setCartOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav
        className="navbar"
        style={scrolled ? { boxShadow: "0 4px 24px rgba(0,0,0,0.08)" } : {}}
      >
        <div className="navbar-inner">
          {/* Brand */}
          <a href="#home" className="nav-brand">
            <StampLogo size={48} fontSize={9} />
            <div className="brand-names">
              <span className="brand-en">Peddi Vari Farms</span>
              <span className="brand-te telugu">మా పొలం నుండి మీ ఇంటికి</span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <ul className="nav-links">
            {["Home", "Products", "About", "Contact"].map((l) => (
              <li key={l}>
                <a href={`#${l.toLowerCase()}`}>{l}</a>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="nav-actions">
            <a
              href="https://wa.me/919999999999"
              target="_blank"
              rel="noreferrer"
              className="nav-whatsapp"
            >
              <WhatsAppIcon />
              <span className="wa-text">Order Now</span>
            </a>
            <button className="cart-btn" onClick={() => setCartOpen(true)}>
              <CartIcon count={cartCount} />
            </button>
            <button className="menu-btn" onClick={() => setMenuOpen(true)}>
              <MenuIcon />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="mobile-drawer" onClick={() => setMenuOpen(false)}>
          {["Home", "Products", "About", "Contact"].map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`}>
              {l}
            </a>
          ))}
        </div>
      )}
    </>
  );
}
