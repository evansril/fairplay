import Link from "next/link";
import { site } from "@/lib/site";

export default function ContactBand() {
  return (
    <section className="contact-band" aria-labelledby="contact-band-title">
      <div className="container contact-band-inner">
        <div>
          <h2 id="contact-band-title">Planning an event?</h2>
          <p>Tell us the date, the occasion and roughly how many guests, and we will come back to you with a written proposal.</p>
        </div>
        <div className="contact-band-actions">
          <Link className="button button-primary" href="/contact">Request a proposal</Link>
          <a className="button button-quiet" href={site.phoneHref}>Call {site.phoneDisplay}</a>
        </div>
      </div>
    </section>
  );
}
