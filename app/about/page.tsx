import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ContactBand from "@/components/ContactBand";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "Who Fair Play Promotions is, what it stands for and the people behind it.",
};

const values = [
  { title: "Fair dealing", description: "Itemised budgets, written agreements and no surprise costs on the invoice." },
  { title: "Reliability", description: "Suppliers confirmed in writing, timings rehearsed, and a plan for when something changes." },
  { title: "Celebration with purpose", description: "Events that recognise people properly and leave something behind for the community." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        crumb="About"
        title="About Fair Play"
        lede="Fair Play Promotions is a Ghanaian event organising and sports promotion agency."
      />

      <section className="section container split" aria-labelledby="mission-title">
        <div>
          <h2 id="mission-title">Our mission</h2>
          <p className="statement statement-small">{site.mission}</p>
        </div>
        <dl className="value-list">
          {values.map(({ title, description }) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{description}</dd>
            </div>
          ))}
        </dl>
      </section>

      <ContactBand />
    </>
  );
}
