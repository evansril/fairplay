import Image from "next/image";
import { ArrowRight, BriefcaseBusiness, CalendarDays, Cake, Headphones, Rocket, Shirt, Trophy, Users } from "lucide-react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import Footer from "@/components/Footer";

const images = {
  hero: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1800&q=85",
  event: "https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=1000&q=85",
  apparel: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1000&q=85",
  entertainment: "https://images.unsplash.com/photo-1571266028243-d220c9c3b90b?auto=format&fit=crop&w=1000&q=85",
  gallery: ["https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=85", "https://images.unsplash.com/photo-1569517282132-25d22f4573e6?auto=format&fit=crop&w=900&q=85", "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=85", "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=900&q=85", "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=900&q=85"],
};

const services = [
  { title: "Event Planning & Management", description: "From corporate events to grand celebrations, we plan and deliver memorable experiences.", image: images.event, icon: CalendarDays },
  { title: "Clothing & Apparel", description: "Custom T-shirts, polos, jerseys and event-branded clothing for individuals and organisations.", image: images.apparel, icon: Shirt },
  { title: "Entertainment", description: "Professional entertainment solutions to energize, engage and elevate your event.", image: images.entertainment, icon: Headphones },
];

const eventTypes = [{ label: "Corporate Events", icon: BriefcaseBusiness }, { label: "Conferences & Seminars", icon: Users }, { label: "Award Ceremonies", icon: Trophy }, { label: "Product Launches", icon: Rocket }, { label: "Anniversary Celebrations", icon: Cake }];

function SectionHeading({ eyebrow, title, action }: { eyebrow: string; title: string; action?: string }) {
  return <div className="section-heading"><div><p className="eyebrow"><span />{eyebrow}</p><h2>{title}</h2></div>{action && <a className="text-link" href="#gallery">{action} <ArrowRight size={19} /></a>}</div>;
}

export default function Home() {
  return <div id="top"><Navbar /><main>
    <HeroSection image={images.hero} />
    <ServicesSection services={services} />
    <section id="our-events" className="section-wrap event-types"><SectionHeading eyebrow="OUR EVENT SERVICES" title="Events We Specialize In" /><div className="event-type-grid">{eventTypes.map(({ label, icon: Icon }) => <a className="event-type" href="#contact" key={label}><Icon /><strong>{label}</strong></a>)}</div></section>
    {/* <section id="gallery" className="section-wrap gallery-section"><SectionHeading eyebrow="OUR RECENT EVENTS" title="Moments Worth Remembering" action="View Event Gallery" /><div className="gallery-grid">{images.gallery.map((src, index) => <div className={`gallery-image gallery-${index + 1}`} key={src}><Image src={src} alt="Fair Play Promotions event experience" fill sizes="(max-width: 800px) 100vw, 25vw" /></div>)}</div></section> */}
    <section id="about" className="about-section section-wrap"><div><p className="eyebrow"><span />ABOUT FAIR PLAY</p><h2>We make every detail feel effortless.</h2><p>Fair Play Promotions brings event planning, apparel and entertainment together under one roof. We collaborate closely with you to shape memorable experiences that feel considered from the first idea to the final applause.</p><a className="text-link" href="#contact">Learn more about us <ArrowRight size={19} /></a></div><div className="about-photo"><Image src={images.entertainment} alt="Atmospheric event lighting and entertainment setup" fill sizes="(max-width: 800px) 100vw, 50vw" /></div></section>
    <section id="contact" className="contact-section section-wrap"><div><p className="eyebrow">LET&apos;S CREATE SOMETHING MEMORABLE</p><h2>Ready to plan your next big moment?</h2><p>Tell us what you&apos;re imagining and we&apos;ll help bring it to life.</p></div><a className="button light-button" href="mailto:hello@fairplaypromotions.com">Start a conversation <ArrowRight size={20} /></a></section>
  </main><Footer /></div>;
}
