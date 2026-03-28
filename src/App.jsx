import "./index.css";
import { CartProvider, useCart } from "./context/CartContext";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ProductGrid from "./components/ProductGrid";
import AboutSection from "./components/AboutSection";
import CartDrawer from "./components/CartDrawer";
import Footer from "./components/Footer";

// Ticker banner
function Ticker() {
  const items = [
    "🛵 Free delivery within 10km",
    "⏰ Order before 9AM for same-day delivery",
    "🌿 100% Organic, No Pesticides",
    "📦 Daily fresh harvest",
    "💬 WhatsApp us now →",
    "🏡 Straight from Telangana fields",
  ];
  const text = items.join("  •  ");
  return (
    <div className="ticker">
      <div className="ticker-inner">
        <span className="ticker-text">{text} &nbsp;&nbsp;&nbsp;</span>
        <span className="ticker-text">{text} &nbsp;&nbsp;&nbsp;</span>
      </div>
    </div>
  );
}

// Toast notification
function Toast() {
  const { toast } = useCart();
  return toast ? <div className="toast">{toast}</div> : null;
}

// Inner app uses context
function AppInner() {
  return (
    <>
      <Header />
      <Ticker />
      <main>
        <Hero />
        <ProductGrid />
        <AboutSection />
      </main>
      <Footer />
      <CartDrawer />
      <Toast />
    </>
  );
}

export default function App() {
  return (
    <CartProvider>
      <AppInner />
    </CartProvider>
  );
}
