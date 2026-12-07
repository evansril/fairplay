import { Mail, MessageCircle, Phone } from "lucide-react";

const links = [
  { label: "Services", href: "#services" },
  { label: "How We Work", href: "#process" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

// TODO: confirm these handles
const socials = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61596946983382",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
        <path d="M9.1 23.7v-8H6.6V12h2.5v-1.6c0-4.1 1.8-6 5.9-6 .8 0 2.1.2 2.6.3V8c-.3 0-.8-.1-1.4-.1-2 0-2.7.8-2.7 2.7V12h3.9l-.7 3.7h-3.2V24C19.4 23.2 24 18.2 24 12 24 5.4 18.6 0 12 0S0 5.4 0 12c0 5.6 3.9 10.4 9.1 11.7Z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/fairplaypromotions",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <rect x="2" y="2" width="20" height="20" rx="5.5" />
        <circle cx="12" cy="12" r="4.2" />
        <path d="M17.5 6.5h.01" />
      </svg>
    ),
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@fairplaypromotions",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12.5 0h3.9c.1 1.5.6 3.1 1.8 4.2 1.1 1.1 2.7 1.6 4.2 1.8V10c-1.4 0-2.9-.4-4.2-1-.6-.3-1.1-.6-1.6-.9v8.7c-.1 1.4-.5 2.8-1.4 3.9-1.3 1.9-3.6 3.2-5.9 3.2-1.4.1-2.9-.3-4.1-1-2-1.2-3.4-3.4-3.6-5.7v-1.5c.2-1.9 1.1-3.7 2.6-5 1.7-1.4 4-2.1 6.2-1.7v4.4c-1-.3-2.2-.2-3 .4-.6.4-1.1 1-1.4 1.8-.2.5-.1 1.1-.1 1.6.2 1.6 1.8 3 3.5 2.9 1.1 0 2.2-.7 2.8-1.6.2-.3.4-.7.4-1.1.1-1.8.1-3.6.1-5.4V0Z" />
      </svg>
    ),
  },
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
          <div className="footer-contact">
            <a href="mailto:fairplaypromotions7@gmail.com"><Mail size={18} aria-hidden="true" /> fairplaypromotions7@gmail.com</a>
            <a href="tel:+233597067761"><Phone size={18} aria-hidden="true" /> 059 706 7761</a>
            <ul className="footer-social" aria-label="Fair Play Promotions on social media">
              {socials.map(({ label, href, icon }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noreferrer" aria-label={label}>
                    {icon}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-bottom">
            <span>© 2026 Fair Play Promotions. All rights reserved.</span>
            <span>Events · Entertainment</span>
          </div>
        </div>
      </footer>
      <a
        className="whatsapp"
        href="https://wa.me/233597067761?text=Hello%20Fair%20Play%20Promotions%2C%20I%20would%20like%20to%20enquire%20about%20your%20services."
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Fair Play Promotions on WhatsApp"
      >
        <MessageCircle aria-hidden="true" />
      </a>
    </>
  );
}
