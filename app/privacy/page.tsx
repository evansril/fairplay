import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  alternates: { canonical: "/privacy" },
  description: "How Fair Play Promotions collects, uses and protects the personal information you share with us.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        crumb="Privacy policy"
        title="Privacy policy"
        lede="How we collect, use and protect the personal information you share with us."
      />

      <article className="section container prose">
        <p className="prose-meta">Effective 8 December 2026</p>

        <h2>Who we are</h2>
        <p>
          {site.name} is an event organising and sports promotion agency based in {site.address}. We are
          responsible for the personal information described in this policy. You can reach us at{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a> or on <a href={site.phoneHref}>{site.phoneDisplay}</a>.
        </p>

        <h2>What we collect</h2>
        <p>We only collect the information you choose to give us when you contact us by form, email, phone or WhatsApp. This can include:</p>
        <ul>
          <li>your name and, if you give it, the organisation you represent</li>
          <li>your phone number and email address</li>
          <li>details of your event, such as the type of event, date, number of guests and budget</li>
          <li>anything else you include in your message</li>
        </ul>
        <p>
          Our website does not use cookies or analytics, and it does not store what you type into the enquiry form.
          The form prepares an email in your own email app, and nothing is sent until you send that email yourself.
        </p>
        <p>
          Like all websites, our hosting provider automatically records basic technical information when the site is
          visited, such as IP address, browser type and the pages requested. This is used to keep the website secure
          and working.
        </p>

        <h2>How we use your information</h2>
        <ul>
          <li>to reply to your enquiry and prepare a proposal</li>
          <li>to plan and deliver the event or service you book with us</li>
          <li>to keep the records we are required to keep by law, for example for accounting and tax</li>
        </ul>
        <p>
          We do not sell your personal information. We will not send you marketing messages unless you have agreed
          to receive them, and you can ask us to stop at any time.
        </p>

        <h2>Who we share it with</h2>
        <p>We share personal information only where it is needed:</p>
        <ul>
          <li>
            with suppliers involved in delivering your event, such as venues, caterers or performers, and only the
            details they need to do their part
          </li>
          <li>with the providers of the services we use to communicate, such as email and WhatsApp</li>
          <li>with authorities where the law requires us to</li>
        </ul>
        <p>
          Some of these providers may store information on servers outside Ghana. Where that happens, we rely on
          providers that apply recognised security standards.
        </p>

        <h2>How long we keep it</h2>
        <p>
          If your enquiry does not lead to a booking, we keep your details for up to 12 months in case you come back to
          us, then delete them. If you book with us, we keep records for as long as we need them to deliver the event
          and to meet our legal and accounting obligations.
        </p>

        <h2>Your rights</h2>
        <p>Under Ghana&apos;s Data Protection Act, 2012 (Act 843), you can ask us to:</p>
        <ul>
          <li>tell you what personal information we hold about you and give you a copy</li>
          <li>correct information that is wrong or incomplete</li>
          <li>delete your information, where we are not required to keep it</li>
          <li>stop using your information for a particular purpose, such as marketing</li>
        </ul>
        <p>
          To make a request, email <a href={`mailto:${site.email}`}>{site.email}</a>. We may need to confirm your
          identity before acting on it. If you are not satisfied with how we handle your information, you can contact
          the Data Protection Commission of Ghana.
        </p>

        <h2>Keeping your information safe</h2>
        <p>
          We limit access to your information to the people who need it to serve you, and we use password-protected
          accounts for email and messaging. No method of sending or storing information is completely secure, but we
          take reasonable steps to protect it.
        </p>

        <h2>Changes to this policy</h2>
        <p>
          We may update this policy from time to time. The date at the top shows when it last changed. If we begin
          collecting information in a new way, for example through website analytics, we will update this page first.
        </p>
      </article>
    </>
  );
}
