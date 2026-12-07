import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ContactBand from "@/components/ContactBand";
import Photo from "@/components/Photo";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "Who Fair Play Promotions is, what it stands for and the people behind it.",
};

// TODO: replace with the real leadership team and their photos (/public/team/...)
const team = [
  { name: "[Full name]", role: "Founder and Chief Executive", image: undefined },
  { name: "[Full name]", role: "Head of Events", image: undefined },
  { name: "[Full name]", role: "Head of Sports", image: undefined },
];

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

      <section className="section section-tint" aria-labelledby="team-title">
        <div className="container">
          <div className="section-head">
            <h2 id="team-title">Leadership</h2>
          </div>
          <ul className="team">
            {team.map(({ name, role, image }) => (
              <li key={role}>
                <Photo src={image} alt={`${name}, ${role}`} needed="portrait" sizes="(max-width: 560px) 100vw, 33vw" />
                <h3>{name}</h3>
                <p>{role}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
