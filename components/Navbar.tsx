"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import SocialIcon from "@/components/SocialIcon";
import { nav, site, socials } from "@/lib/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header">
      <div className="utility-bar">
        <div className="container utility-inner">
          <p className="utility-tagline">{site.tagline}</p>
          <div className="utility-links">
            <a href={site.phoneHref}><Phone size={14} aria-hidden="true" /> {site.phoneDisplay}</a>
            <a href={`mailto:${site.email}`}><Mail size={14} aria-hidden="true" /> {site.email}</a>
            <ul className="utility-social" aria-label="Social media">
              {socials.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noreferrer" aria-label={label}>
                    <SocialIcon name={label} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <nav className="container main-nav" aria-label="Main">
        <Link className="wordmark" href="/" aria-label={`${site.name}, home`}>
          <span className="wordmark-name">Fair Play</span>
          <span className="wordmark-sub">Promotions</span>
        </Link>

        <button
          className="menu-button"
          type="button"
          aria-expanded={open}
          aria-controls="main-links"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          <span>{open ? "Close" : "Menu"}</span>
        </button>

        <div id="main-links" className={`nav-links${open ? " is-open" : ""}`}>
          <ul>
            {nav.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={pathname.startsWith(href) ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <Link className="button button-primary nav-cta" href="/contact" onClick={() => setOpen(false)}>Request a proposal</Link>
        </div>
      </nav>
    </header>
  );
}
