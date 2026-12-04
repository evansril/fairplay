"use client";

import { CalendarDays, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const links = [
  { label: "Events", href: "#our-events" },
  { label: "How We Work", href: "#process" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Primary navigation">
        <a className="brand" href="#top" aria-label="Fair Play Promotions home">
          <span className="brand-mark" aria-hidden="true">FP</span>
          <span className="brand-name">
            <strong>Fair Play</strong>
            <span>Promotions</span>
          </span>
        </a>
        <button
          className="mobile-menu-button"
          type="button"
          aria-expanded={open}
          aria-controls="primary-links"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>
        <div id="primary-links" className={`nav-links ${open ? "is-open" : ""}`}>
          {links.map(({ label, href }) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a className="button button-primary nav-cta" href="#contact" onClick={() => setOpen(false)}>
            <CalendarDays size={18} aria-hidden="true" /> Plan Your Event
          </a>
        </div>
      </nav>
    </header>
  );
}
