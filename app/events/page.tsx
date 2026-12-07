import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import EventLedger from "@/components/EventLedger";
import ContactBand from "@/components/ContactBand";
import Photo from "@/components/Photo";
import { pastEvents } from "@/lib/site";

export const metadata: Metadata = {
  title: "Past events",
  description: "A record of events organised by Fair Play Promotions.",
};

export default function EventsPage() {
  const featured = pastEvents.slice(0, 3);

  return (
    <>
      <PageHeader
        crumb="Past events"
        title="Past events"
        lede="A record of events we have planned and delivered, with the dates, venues and number of guests."
      />

      <section className="section container" aria-labelledby="featured-title">
        <h2 id="featured-title" className="sr-only">Featured events</h2>
        <ul className="gallery">
          {featured.map((event, i) => (
            <li key={i}>
              <figure>
                <Photo
                  src={event.image}
                  alt={`${event.title}, ${event.venue}`}
                  needed={`${event.category.toLowerCase()} photo`}
                  sizes={i === 0 ? "(max-width: 860px) 100vw, 66vw" : "(max-width: 860px) 100vw, 33vw"}
                />
                <figcaption>
                  <strong>{event.title}</strong>
                  <span>{event.date}, {event.venue}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>

      <section className="section section-tint" aria-labelledby="record-title">
        <div className="container">
          <div className="section-head">
            <h2 id="record-title">Full record</h2>
          </div>
          <EventLedger events={pastEvents} caption="All events organised by Fair Play Promotions" />
        </div>
      </section>

      <ContactBand />
    </>
  );
}
