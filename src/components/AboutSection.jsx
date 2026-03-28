import { PROMISES, TESTIMONIALS } from "../data/products";
import { StarIcon } from "./icons";

function PromisesSection() {
  return (
    <section id="about" className="section promises-bg">
      <div className="section-inner">
        <span className="section-eyebrow">Why Choose Us</span>
        <h2 className="section-title">The Peddi Vari Promise</h2>
        <p className="section-te" style={{ color: "rgba(255,255,255,0.4)" }}>
          <span className="telugu">పెద్ది వారి హామీ</span>
        </p>

        <div className="promises-grid">
          {PROMISES.map((pm) => (
            <div key={pm.title} className="promise-card">
              <span className="promise-icon">{pm.icon}</span>
              <div className="promise-title">{pm.title}</div>
              <div className="promise-te telugu">{pm.telugu}</div>
              <div className="promise-desc">{pm.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section className="section testimonials-bg">
      <div className="section-inner">
        <span className="section-eyebrow">Customer Stories</span>
        <h2 className="section-title">What Our Customers Say</h2>
        <p className="section-te telugu">మా కస్టమర్లు చెప్పేది</p>

        <div className="testimonials-grid">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="testi-card">
              <div className="testi-stars">
                {[...Array(t.stars)].map((_, j) => (
                  <StarIcon key={j} filled />
                ))}
              </div>
              <p className="testi-quote">"{t.quote}"</p>
              <div className="testi-author">
                <div className="testi-avatar">👤</div>
                <div>
                  <div className="testi-name">{t.name}</div>
                  <div className="testi-village">📍 {t.village}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Exports both sections together under AboutSection
export default function AboutSection() {
  return (
    <>
      <PromisesSection />
      <TestimonialsSection />
    </>
  );
}
