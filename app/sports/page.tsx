import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ContactBand from "@/components/ContactBand";
import { sportsServices } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sports",
  alternates: { canonical: "/sports" },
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

      {/* Add a <Photo src="/sports.jpg" ... /> above the list once there is a real sports photo */}
      <div className="section container">
        <ul className="index-list index-list-ruled">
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
