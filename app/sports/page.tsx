import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ContactBand from "@/components/ContactBand";
import Photo from "@/components/Photo";
import { sportsServices } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sports",
  description: "Tournaments, sports awards, corporate sports days and athlete promotion by Fair Play Promotions.",
};

export default function SportsPage() {
  return (
    <>
      <PageHeader
        crumb="Sports"
        title="Sports"
        lede="We organise competitions, honour the people who win them, and help athletes and clubs grow their profile."
      />

      <div className="section container split">
        <Photo
          className="split-photo"
          alt="Players and spectators at a Fair Play tournament"
          needed="a tournament or sports awards night"
          sizes="(max-width: 860px) 100vw, 45vw"
        />
        <ul className="index-list index-list-plain">
          {sportsServices.map(({ title, description }) => (
            <li key={title}>
              <div>
                <h2>{title}</h2>
                <p>{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <ContactBand />
    </>
  );
}
