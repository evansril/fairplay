import Link from "next/link";
import { MessageCircle } from "lucide-react";
import SocialIcon from "@/components/SocialIcon";
import Wordmark from "@/components/Wordmark";
import { nav, services, site, socials } from "@/lib/site";

export default function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-about">
              <Wordmark light />
              <p>{site.mission}</p>
              <ul className="footer-social" aria-label="Fair Play Promotions on social media">
                {socials.map(({ label, href }) => (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noreferrer" aria-label={label}>
                      <SocialIcon name={label} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <nav aria-labelledby="footer-services">
              <h2 id="footer-services">Services</h2>
              <ul>
                {services.map(({ slug, title }) => (
                  <li key={slug}><Link href={`/services#${slug}`}>{title}</Link></li>
                ))}
              </ul>
            </nav>

            <nav aria-labelledby="footer-company">
              <h2 id="footer-company">Company</h2>
              <ul>
                {nav.filter((n) => n.href !== "/services").map(({ label, href }) => (
                  <li key={href}><Link href={href}>{label}</Link></li>
                ))}
              </ul>
            </nav>

            <div>
              <h2>Contact</h2>
              <address>
                <a href={site.phoneHref}>{site.phoneDisplay}</a>
                <a href={`mailto:${site.email}`}>{site.email}</a>
                <span>{site.address}</span>
                <span>{site.hours}</span>
              </address>
            </div>
          </div>

          <div className="footer-bottom">
            <p>© 2026 {site.name}. All rights reserved.</p>
            {site.registration && <p>Registered in Ghana, no. {site.registration}</p>}
            <ul className="footer-legal">
              <li><Link href="/privacy">Privacy policy</Link></li>
              <li><Link href="/terms">Terms of use</Link></li>
            </ul>
          </div>
        </div>
      </footer>

      <a
        className="whatsapp"
        href={site.whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Fair Play Promotions on WhatsApp"
      >
        <MessageCircle aria-hidden="true" />
      </a>
    </>
  );
}
