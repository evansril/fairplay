import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import ContactBand from "@/components/ContactBand";
import { services, steps } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  alternates: { canonical: "/services" },
  description: "Corporate events, conferences, award ceremonies, international memorials, product launches, celebrations and entertainment booking in Ghana.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        crumb="Services"
        title="Services"
        lede="Every event is planned around what it is for. These are the occasions we organise most often, and what our work on each one covers."
      />

      <div className="section container">
        <div className="service-list">
          {services.map(({ slug, title, summary, includes }) => (
            <section key={slug} id={slug} className="service" aria-labelledby={`${slug}-title`}>
              <h2 id={`${slug}-title`}>{title}</h2>
              <div>
                <p>{summary}</p>
                <h3 className="sr-only">Included</h3>
                <ul className="checklist">
                  {includes.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <Link className="text-link" href="/contact">Ask about {title.toLowerCase()}</Link>
              </div>
            </section>
          ))}
        </div>
      </div>

      <section className="section section-tint" aria-labelledby="process-title">
        <div className="container">
          <div className="section-head">
            <h2 id="process-title">How we work with you</h2>
          </div>
          <ol className="steps">
            {steps.map(({ title, description }) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
