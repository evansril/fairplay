import { MessageCircle } from "lucide-react";

const links = [
  { label: "Events", href: "#our-events" },
  { label: "How We Work", href: "#process" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="container">
          <div className="footer-main">
            <a className="brand footer-brand" href="#top" aria-label="Fair Play Promotions home">
              <span className="brand-mark" aria-hidden="true">FP</span>
              <span className="brand-name">
                <strong>Fair Play</strong>
                <span>Promotions</span>
              </span>
            </a>
            <p>Extraordinary events, exceptional experiences.</p>
            <nav className="footer-links" aria-label="Footer navigation">
              {links.map(({ label, href }) => (
                <a key={href} href={href}>{label}</a>
              ))}
            </nav>
          </div>
          <div className="footer-bottom">
            <span>© 2026 Fair Play Promotions. All rights reserved.</span>
            <span>Events · Entertainment</span>
          </div>
        </div>
      </footer>
      <a
        className="whatsapp"
        href="https://wa.me/15551234567?text=Hello%20Fair%20Play%20Promotions%2C%20I%20would%20like%20to%20enquire%20about%20your%20services."
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Fair Play Promotions on WhatsApp"
      >
        <MessageCircle aria-hidden="true" />
      </a>
    </>
  );
}
