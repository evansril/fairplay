import type { PastEvent } from "@/lib/site";

type Props = { events: PastEvent[]; caption: string };

// A dated record of delivered events. Reads as a table on wide screens, stacks on mobile.
export default function EventLedger({ events, caption }: Props) {
  return (
    <table className="ledger">
      <caption className="sr-only">{caption}</caption>
      <thead>
        <tr>
          <th scope="col">Date</th>
          <th scope="col">Event</th>
          <th scope="col">Venue</th>
          <th scope="col">Attendance</th>
        </tr>
      </thead>
      <tbody>
        {events.map((event, i) => (
          <tr key={i}>
            <td className="ledger-date">{event.date}</td>
            <th scope="row">
              <span className="ledger-title">{event.title}</span>
              <span className="ledger-category">{event.category}</span>
            </th>
            <td data-label="Venue">{event.venue}</td>
            <td data-label="Attendance">{event.guests}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
