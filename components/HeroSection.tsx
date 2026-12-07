import Image from "next/image";
import { ArrowRight, ClipboardList, Music, Sparkles } from "lucide-react";

type HeroSectionProps = {
  image: string;
};

const highlights = [
  { label: "Event Planning", icon: ClipboardList },
  { label: "Management", icon: Sparkles },
  { label: "Entertainment", icon: Music },
];

export default function HeroSection({ image }: HeroSectionProps) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <Image
        className="hero-image"
        src={image}
        alt="Modern event hall with round tables, large projection screens and a wooden ceiling"
        fill
        priority
        sizes="100vw"
      />
      <div className="hero-shade" aria-hidden="true" />
      <div className="hero-inner container">
        <p className="kicker">
          Create <span aria-hidden="true">·</span> Plan <span aria-hidden="true">·</span> Manage{" "}
          <span aria-hidden="true">·</span> Deliver
        </p>
        <h1 id="hero-title">
          Extraordinary events.
          <br />
          <em>Exceptional experiences.</em>
        </h1>
        <p className="hero-text">
          Your trusted partner for event planning, management and entertainment in Ghana — from the
          first idea to the final applause.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#contact">
            Plan Your Event <ArrowRight size={20} aria-hidden="true" />
          </a>
          <a className="button button-ghost" href="#services">
            Explore Our Services
          </a>
        </div>
        <ul className="hero-highlights">
          {highlights.map(({ label, icon: Icon }) => (
            <li key={label}>
              <Icon size={20} aria-hidden="true" />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
