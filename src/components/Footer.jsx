import { WhatsAppIcon, InstagramIcon } from "./icons";
import StampLogo from "./StampLogo";

export default function Footer() {
  return (
    <footer id="contact">
      <div className="footer-inner">
        <div className="footer-grid">
          {/* Brand Column */}
          <div className="footer-brand">
            <div className="footer-logo-row">
              <StampLogo size={44} fontSize={8} />
              <div>
                <div className="footer-brand-name">Peddi Vari Farms</div>
                <div className="footer-brand-te telugu">
                  మా పొలం నుండి మీ ఇంటికి
                </div>
              </div>
            </div>
            <p className="footer-desc">
              Farm-fresh produce delivered straight from our Telangana fields to
              your kitchen. Three generations of farming, brought to your
              doorstep.
            </p>
            <div className="footer-socials">
              <a
                href="https://wa.me/919999999999"
                className="social-btn"
                target="_blank"
                rel="noreferrer"
              >
                <WhatsAppIcon />
              </a>
              <a
                href="https://instagram.com/peddivarifarms"
                className="social-btn"
                target="_blank"
                rel="noreferrer"
              >
                <InstagramIcon />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <div className="footer-col-title">Quick Links</div>
            <ul className="footer-links">
              {["Home", "Products", "About Us", "Contact"].map((l) => (
                <li key={l}>
                  <a href={`#${l.toLowerCase().replace(" ", "")}`}>→ {l}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div className="footer-col-title">Contact Us</div>
            <div className="footer-contact">
              <div className="footer-contact-item">
                📍 Peddi Vari Thanda, Nalgonda District, Telangana – 508001
              </div>
              <div className="footer-contact-item">
                📞{" "}
                <a href="tel:+919999999999">+91 99999 99999</a>
              </div>
              <div className="footer-contact-item">
                ✉️{" "}
                <a href="mailto:farm@peddivarifarms.in">
                  farm@peddivarifarms.in
                </a>
              </div>
              <div className="footer-contact-item">🕐 Mon–Sun: 6 AM – 8 PM</div>
            </div>
          </div>

          {/* Order CTA */}
          <div>
            <div className="footer-col-title">Order Now</div>
            <p
              style={{
                fontSize: 14,
                color: "rgba(255,255,255,0.55)",
                marginBottom: 16,
                lineHeight: 1.6,
              }}
            >
              The easiest way to order is via WhatsApp. We respond within
              minutes!
            </p>
            <a
              href="https://wa.me/919999999999"
              target="_blank"
              rel="noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "#25D366",
                color: "white",
                padding: "12px 20px",
                borderRadius: 100,
                fontWeight: 700,
                fontSize: 14,
                textDecoration: "none",
              }}
            >
              <WhatsAppIcon /> WhatsApp Us
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p className="footer-copy">
            © 2026 Peddi Vari Farms. All rights reserved.
          </p>
          <p className="footer-copy">తెలంగాణ | Made with ❤️ for farmers</p>
        </div>
      </div>
    </footer>
  );
}
