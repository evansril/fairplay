"use client";

import { CalendarDays, ChevronDown, Menu, X } from "lucide-react";
import { useState } from "react";

const links = ["Services", "About", "Contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Primary navigation">
        <a className="brand" href="#top" aria-label="Fair Play Promotions home">
          <span className="brand-mark">FP</span>
          <span><strong>Fair Play</strong><b>Promotions</b></span>
        </a>
        <button className="mobile-menu-button" type="button" aria-expanded={open} aria-controls="primary-links" onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}<span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>
        <div id="primary-links" className={`nav-links ${open ? "is-open" : ""}`}>
          <a className="active" href="#top" onClick={() => setOpen(false)}>Home</a>
          {links.map((link) => <a key={link} href={`#${link.toLowerCase().replaceAll(" ", "-")}`} onClick={() => setOpen(false)}>{link}{link === "Services" && <ChevronDown size={15} />}</a>)}
          <a className="nav-cta" href="#contact" onClick={() => setOpen(false)}><CalendarDays size={18} /> Plan Your Event</a>
        </div>
      </nav>
    </header>
  );
}
