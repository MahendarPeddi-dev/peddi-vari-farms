export default function Hero() {
  const scrollToProducts = () => {
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="hero">
      <div className="hero-glow" />
      <div className="hero-glow2" />

      <div className="hero-inner">
        {/* Left: Copy */}
        <div>
          <div className="hero-eyebrow">🌾 Telangana's Finest Farm Produce</div>
          <h1 className="hero-title">
            From Our
            <br />
            <span>Farm</span> to
            <br />
            Your Home
          </h1>
          <p className="hero-telugu telugu">మా పొలం నుండి మీ ఇంటికి</p>
          <p className="hero-desc">
            100% natural, farm-fresh produce — vegetables, fruits, eggs, poultry
            and more. Three generations of farming excellence from Nalgonda,
            Telangana.
          </p>
          <div className="hero-ctas">
            <button className="btn-primary" onClick={scrollToProducts}>
              🛒 Shop Now / కొనండి
            </button>
            <a href="#about" className="btn-outline">
              Learn More →
            </a>
          </div>
          <div className="hero-badges">
            {[
              "🌿 100% Organic",
              "🚜 Farm Direct",
              "📦 Daily Fresh",
              "✅ No Middlemen",
              "🚵 Free Delivery",
            ].map((b) => (
              <span key={b} className="hero-badge">
                {b}
              </span>
            ))}
          </div>
        </div>

        {/* Right: Floating image cards */}
        <div className="hero-visual">
          <div className="hero-card-stack">
            <div className="hero-card hero-card-1">
              <img
                src="https://images.unsplash.com/photo-1576181256399-834e3b3a49bf?w=400&q=80"
                alt="Farm vegetables"
              />
            </div>
            <div className="hero-card hero-card-2">
              <img
                src="https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400&q=80"
                alt="Fresh eggs"
              />
            </div>
            <div className="hero-card hero-card-3">
              <img
                src="https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=400&q=80"
                alt="Organic farm"
              />
            </div>
          </div>

          {/* Stats strip */}
          <div className="hero-stat-strip">
            {[
              ["500+", "Happy Families"],
              ["10km", "Free Delivery"],
              ["9AM", "Order Cutoff"],
            ].map(([n, l]) => (
              <div key={l} className="hero-stat">
                <span className="hero-stat-num">{n}</span>
                <span className="hero-stat-label">{l}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
