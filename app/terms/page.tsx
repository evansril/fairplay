import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of use",
  alternates: { canonical: "/terms" },
  description: "The terms that apply when you use the Fair Play Promotions website.",
};

export default function TermsPage() {
  return (
    <>
      <PageHeader
        crumb="Terms of use"
        title="Terms of use"
        lede="The terms that apply when you use this website."
      />

      <article className="section container prose">
        <p className="prose-meta">Effective 8 December 2026</p>

        <h2>About these terms</h2>
        <p>
          This website is run by {site.name}, based in {site.address}. By using it, you agree to these terms. If you do
          not agree, please do not use the website.
        </p>

        <h2>Information on this website</h2>
        <p>
          The content on this website is general information about our services. It is not an offer or a quotation.
          We work to keep it accurate and up to date, but services, availability and prices can change.
        </p>

        <h2>Bookings</h2>
        <p>
          Every event or service we provide is confirmed in a written proposal and agreement. That agreement sets out
          the scope of work, fees, payment schedule and cancellation terms, and it takes priority over anything on this
          website.
        </p>

        <h2>Our content</h2>
        <p>
          The text, logo, design and images on this website belong to {site.name} or are used with permission. You may
          view and share pages for personal or business reference, but you may not copy, reproduce or reuse our content
          or branding for other purposes without our written permission.
        </p>

        <h2>Using the website</h2>
        <p>You agree not to:</p>
        <ul>
          <li>use the website for anything unlawful or fraudulent</li>
          <li>send us false information through our contact channels</li>
          <li>try to interfere with the website, its security or its hosting</li>
        </ul>

        <h2>Links to other websites</h2>
        <p>
          The website links to services we do not control, such as Facebook, Instagram, TikTok and WhatsApp. Their own
          terms and privacy policies apply when you use them, and we are not responsible for their content.
        </p>

        <h2>Liability</h2>
        <p>
          The website is provided as it is. To the extent the law allows, we are not liable for any loss arising from
          your use of the website or from relying on its content. Nothing in these terms limits liability that cannot be
          limited under the laws of Ghana.
        </p>

        <h2>Your privacy</h2>
        <p>
          How we handle personal information is explained in our <Link href="/privacy">privacy policy</Link>.
        </p>

        <h2>Governing law</h2>
        <p>These terms are governed by the laws of the Republic of Ghana, and the courts of Ghana have jurisdiction over any dispute.</p>

        <h2>Changes and contact</h2>
        <p>
          We may update these terms from time to time; the date at the top shows when they last changed. Questions
          about these terms can be sent to <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </article>
    </>
  );
}
