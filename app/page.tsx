import Link from "next/link";
import HeroSection from "@/components/HeroSection";
import ContactBand from "@/components/ContactBand";
import type { Metadata } from "next";
import { services, site, socials, steps } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

// Structured data so search engines can identify the business.
const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  logo: `${site.url}/logo-mark.png`,
  email: site.email,
  telephone: "+233597067761",
  address: { "@type": "PostalAddress", addressLocality: "Accra", addressCountry: "GH" },
  sameAs: socials.filter((s) => s.label === "Facebook").map((s) => s.href),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }}
      />
      <HeroSection image="/playfair.png" />

      <section className="section container intro" aria-labelledby="intro-title">
        <h2 id="intro-title" className="sr-only">About Fair Play Promotions</h2>
        <p className="statement">{site.mission}</p>
        <div className="intro-aside">
          <p>
            We are an Accra-based team that plans, manages and delivers events and sports promotions
            for organisations, communities and families.
          </p>
          <Link className="text-link" href="/about">About Fair Play</Link>
        </div>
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

      {/* Add a <Photo src="/sports.jpg" ... /> back here once there is a real sports photo */}
      <section className="feature" aria-labelledby="sports-title">
        <div className="container feature-copy">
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
