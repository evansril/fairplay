import Image from "next/image";
import { ArrowRight, CalendarDays, Headphones, Play, Shirt } from "lucide-react";

type HeroSectionProps = {
  image: string;
};

export default function HeroSection({ image }: HeroSectionProps) {
  return (
    <section className="hero section-wrap">
      <div className="hero-copy">
        <p className="kicker">CREATE <span>•</span> PLAN <span>•</span> MANAGE <span>•</span> DELIVER</p>
        <h1>Extraordinary Events.<br /><em>Exceptional Experiences.</em></h1>
        <p className="hero-text">Your trusted partner for event planning in Ghana</p>
        <div className="hero-actions">
          <a className="button primary" href="#contact">Plan Your Event <ArrowRight size={20} /></a>
          {/* <a className="button secondary" href="#gallery"><Play size={18} fill="currentColor" /> Explore Our Work</a> */}
        </div>
        {/* <div className="service-indicators">
          <span><CalendarDays /> Event Planning</span>
          <span><Shirt /> Clothing &amp; Apparel</span>
          <span><Headphones /> Entertainment</span>
        </div> */}
      </div>
      <div className="hero-media">
        <Image src={image} alt="Elegant gala event with decorated tables and stage lighting" fill priority sizes="(max-width: 900px) 100vw, 54vw" />
      </div>
    </section>
  );
}
