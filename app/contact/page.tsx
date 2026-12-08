import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  alternates: { canonical: "/contact" },
  description: "Request a proposal from Fair Play Promotions by phone, WhatsApp or email.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        crumb="Contact"
        title="Request a proposal"
        lede="Tell us about your event and we will come back to you with a written plan and budget."
      />

      <div className="section container contact-layout">
        <ContactForm />

        <aside className="contact-details" aria-labelledby="direct-title">
          <h2 id="direct-title">Contact us directly</h2>
          <dl>
            <div><dt>Phone</dt><dd><a href={site.phoneHref}>{site.phoneDisplay}</a></dd></div>
            <div><dt>WhatsApp</dt><dd><a href={site.whatsapp} target="_blank" rel="noreferrer">Message us on WhatsApp</a></dd></div>
            <div><dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>
            <div><dt>Office</dt><dd>{site.address}</dd></div>
            <div><dt>Hours</dt><dd>{site.hours}</dd></div>
          </dl>
        </aside>
      </div>
    </>
  );
}
