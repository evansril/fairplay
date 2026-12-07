import Image from "next/image";
import {
  ArrowRight,
  BriefcaseBusiness,
  Cake,
  Check,
  Mail,
  Phone,
  MessageCircle,
  Rocket,
  Trophy,
  Users,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import Footer from "@/components/Footer";

const images = {
  hero: "/playfair.png",
  about: "https://images.unsplash.com/photo-1571266028243-d220c9c3b90b?auto=format&fit=crop&w=1200&q=80",
};

const eventTypes = [
  { label: "Corporate Events", description: "Retreats, dinners and staff celebrations that reflect your brand.", icon: BriefcaseBusiness },
  { label: "Conferences & Seminars", description: "Smooth logistics, staging and flow for every session.", icon: Users },
  { label: "Award Ceremonies", description: "Red-carpet moments, polished programmes and big reveals.", icon: Trophy },
  { label: "Product Launches", description: "Launch experiences built to get people talking.", icon: Rocket },
  { label: "Anniversary Celebrations", description: "Milestones marked with warmth, style and great entertainment.", icon: Cake },
];

const steps = [
  { title: "Create", description: "We listen to your goals and shape a concept that fits your audience and budget." },
  { title: "Plan", description: "Venues, vendors, timelines and entertainment — all organised into one clear plan." },
  { title: "Manage", description: "Our team coordinates every supplier and detail so you never have to chase anyone." },
  { title: "Deliver", description: "On the day we run the show, so you can enjoy the moment with your guests." },
];

const promises = ["One team from concept to clean-up", "Entertainment that fits your crowd", "Clear budgets and timelines"];

const WHATSAPP_URL =
  "https://wa.me/233597067761?text=Hello%20Fair%20Play%20Promotions%2C%20I%20would%20like%20to%20enquire%20about%20your%20services.";

function SectionHeading({ id, eyebrow, title, intro }: { id: string; eyebrow: string; title: string; intro?: string }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id}>{title}</h2>
      {intro && <p className="section-intro">{intro}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <div id="top">
      <Navbar />
      <main>
        <HeroSection image={images.hero} />

        <section id="services" className="section container" aria-labelledby="events-title">
          <SectionHeading
            id="events-title"
            eyebrow="Our services"
            title="Events we specialise in"
            intro="Whatever the occasion, we bring the planning, production and entertainment together under one roof."
          />
          <ul className="event-grid">
            {eventTypes.map(({ label, description, icon: Icon }) => (
              <li key={label}>
                <a className="event-card" href="#contact">
                  <span className="event-icon"><Icon aria-hidden="true" /></span>
                  <h3>{label}</h3>
                  <p>{description}</p>
                  <span className="event-link">
                    Enquire <ArrowRight size={16} aria-hidden="true" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id="process" className="process" aria-labelledby="process-title">
          <div className="container">
            <SectionHeading
              id="process-title"
              eyebrow="How we work"
              title="From first idea to final applause"
            />
            <ol className="process-grid">
              {steps.map(({ title, description }, i) => (
                <li className="process-step" key={title}>
                  <span className="process-number" aria-hidden="true">0{i + 1}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="about" className="section container about" aria-labelledby="about-title">
          <div className="about-photo">
            <Image
              src={images.about}
              alt="Atmospheric event lighting and entertainment setup"
              fill
              sizes="(max-width: 900px) 100vw, 50vw"
            />
          </div>
          <div className="about-copy">
            <p className="eyebrow">About Fair Play</p>
            <h2 id="about-title">We make every detail feel effortless.</h2>
            <p>
              Fair Play Promotions is an event organizing and sports agency based in ghana. We are aimed at publicly celebrating important days, events, people and achievements to inspire and empower socio-economic development.
            </p>
            <ul className="promise-list">
              {promises.map((item) => (
                <li key={item}>
                  <Check size={18} aria-hidden="true" /> {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="contact" className="container contact-wrap" aria-labelledby="contact-title">
          <div className="contact">
            <div>
              <p className="eyebrow">Let&apos;s create something memorable</p>
              <h2 id="contact-title">Ready to plan your next big moment?</h2>
              <p>Tell us what you&apos;re imagining and we&apos;ll help bring it to life.</p>
            </div>
            <div className="contact-actions">
              <a className="button button-light" href="mailto:fairplaypromotions7@gmail.com">
                <Mail size={20} aria-hidden="true" /> Email us
              </a>
              <a className="button button-outline-light" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                <MessageCircle size={20} aria-hidden="true" /> WhatsApp
              </a>
              <a className="button button-outline-light" href="tel:+233597067761">
                <Phone size={20} aria-hidden="true" /> 059 706 7761
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
