"use client";

import { useState, type FormEvent } from "react";
import { services, site } from "@/lib/site";

// No backend yet: the form composes an email in the visitor's mail app.
// TODO: connect to a form service or API route so enquiries arrive without a mail app.
export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();

    const subject = `Event enquiry: ${get("type") || "General"}${get("date") ? `, ${get("date")}` : ""}`;
    const body = [
      `Name: ${get("name")}`,
      `Organisation: ${get("organisation") || "-"}`,
      `Phone: ${get("phone")}`,
      `Email: ${get("email")}`,
      `Type of event: ${get("type") || "-"}`,
      `Date: ${get("date") || "-"}`,
      `Expected guests: ${get("guests") || "-"}`,
      "",
      get("message"),
    ].join("\n");

    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>
          Full name
          <input name="name" autoComplete="name" required />
        </label>
        <label>
          <span>Organisation <span className="optional">(optional)</span></span>
          <input name="organisation" autoComplete="organization" />
        </label>
      </div>
      <div className="form-row">
        <label>
          Phone
          <input name="phone" type="tel" autoComplete="tel" required />
        </label>
        <label>
          Email
          <input name="email" type="email" autoComplete="email" required />
        </label>
      </div>
      <div className="form-row form-row-3">
        <label>
          Type of event
          <select name="type" defaultValue="">
            <option value="">Choose one</option>
            {services.map(({ slug, title }) => <option key={slug}>{title}</option>)}
            <option>Sports event</option>
            <option>Something else</option>
          </select>
        </label>
        <label>
          Date
          <input name="date" type="date" />
        </label>
        <label>
          Expected guests
          <input name="guests" type="number" min="1" inputMode="numeric" />
        </label>
      </div>
      <label>
        Tell us about the event
        <textarea name="message" rows={6} required />
      </label>
      <div className="form-actions">
        <button className="button button-primary" type="submit">Send enquiry</button>
        <p className="form-note" role="status">
          {sent
            ? `Your email app should now be open with the enquiry ready to send. If it did not open, email us at ${site.email}.`
            : "This opens your email app with your enquiry filled in."}
        </p>
      </div>
    </form>
  );
}
