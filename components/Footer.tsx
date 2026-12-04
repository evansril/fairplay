import { Zap } from "lucide-react";

export default function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="footer-main">
          <a className="brand footer-brand" href="#top">
            <span className="brand-mark">FP</span>
            <span><strong>Fair Play</strong><b>Promotions</b></span>
          </a>
          <p>Extraordinary events, exceptional experiences.</p>
          <div className="footer-links">
            <a href="#services">Services</a><a href="#our-events">Our Events</a><a href="#apparel">Apparel</a><a href="#about">About</a><a href="#contact">Contact</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2025 Fair Play Promotions. All rights reserved.</span>
          <span>EVENTS · APPAREL · ENTERTAINMENT</span>
        </div>
      </footer>
      <a className="whatsapp" href="https://wa.me/15551234567?text=Hello%20Fair%20Play%20Promotions%2C%20I%20would%20like%20to%20enquire%20about%20your%20services." target="_blank" rel="noreferrer" aria-label="Chat with Fair Play Promotions on WhatsApp"><Zap fill="currentColor" /></a>
    </>
  );
}
