"use client";

import { dayName } from "@/lib/time";
import { useDesktop } from "../store";

export default function Calendar() {
  const bookings = Object.values(useDesktop().bookings);
  return (
    <div className="pad">
      <p>Bookings you make in the other apps land here.</p>
      <ol className="days">
        {Array.from({ length: 8 }, (_, day) => {
          const events = bookings.filter((b) => b.day === day).sort((a, b) => a.time.localeCompare(b.time));
          return (
            <li key={day}>
              <span>{day ? dayName(day) : "Today"}</span>
              <div>{events.length ? events.map((b) => <div key={b.title}>{b.time} {b.title}</div>) : <span className="soft">Free</span>}</div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
