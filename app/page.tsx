import Link from "next/link";
import HeroSection from "@/components/HeroSection";
import EventLedger from "@/components/EventLedger";
import ContactBand from "@/components/ContactBand";
import Photo from "@/components/Photo";
import { pastEvents, services, site, steps } from "@/lib/site";

export default function Home() {
  return (
    <>
      <HeroSection image="/playfair.png" />

      <section className="section container intro" aria-labelledby="intro-title">
        <h2 id="intro-title" className="sr-only">About Fair Play Promotions</h2>
        <p className="statement">{site.mission}</p>
        {/* TODO: replace bracketed figures with real numbers */}
        <dl className="facts">
          <div><dt>Founded</dt><dd>[Year]</dd></div>
          <div><dt>Events delivered</dt><dd>[Number]</dd></div>
          <div><dt>Guests hosted</dt><dd>[Number]</dd></div>
          <div><dt>Based in</dt><dd>{site.address}</dd></div>
        </dl>
      </section>

      <section className="section section-tint" aria-labelledby="services-title">
        <div className="container">
          <div className="section-head">
            <h2 id="services-title">What we organise</h2>
            <Link className="text-link" href="/services">All services</Link>
          </div>
          <ul className="index-list">
            {services.map(({ slug, title, summary }) => (
              <li key={slug}>
                <Link href={`/services#${slug}`}>
                  <h3>{title}</h3>
                  <p>{summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section container" aria-labelledby="record-title">
        <div className="section-head">
          <h2 id="record-title">Recent events</h2>
          <Link className="text-link" href="/events">Full record</Link>
        </div>
        <EventLedger events={pastEvents.slice(0, 4)} caption="Recent events organised by Fair Play Promotions" />
      </section>

      <section className="feature" aria-labelledby="sports-title">
        <Photo
          className="feature-photo"
          alt="Athletes competing at a Fair Play sports event"
          needed="a sports event you organised"
          sizes="(max-width: 860px) 100vw, 50vw"
        />
        <div className="feature-copy">
          <h2 id="sports-title">Sports, promoted properly</h2>
          <p>
            Alongside events, Fair Play is a sports promotion agency. We organise tournaments and sports
            awards, and help athletes and clubs reach the sponsors and audiences they deserve.
          </p>
          <Link className="button button-on-dark" href="/sports">Sports services</Link>
        </div>
      </section>

      <section className="section container" aria-labelledby="process-title">
        <div className="section-head">
          <h2 id="process-title">How an event comes together</h2>
        </div>
        <ol className="steps">
          {steps.map(({ title, description }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </section>

      <ContactBand />
    </>
  );
}
