import { addDays, eachDayOfInterval, format, isToday } from "date-fns";
import { ContentItem } from "../lib/types";

interface ReleaseCalendarProps {
  range: { start: Date; end: Date };
  events: Record<string, ContentItem[]>;
}

export function ReleaseCalendar({ range, events }: ReleaseCalendarProps) {
  const days = eachDayOfInterval({ start: range.start, end: range.end });
  const weekDay = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const weekRows: (Date | null)[][] = [];

  let buffer: (Date | null)[] = [];
  days.forEach((day) => {
    if (buffer.length === 0) {
      buffer = Array(day.getDay()).fill(null);
    }
    buffer.push(day);
    if (buffer.length === 7) {
      weekRows.push(buffer);
      buffer = [];
    }
  });
  if (buffer.length) {
    while (buffer.length < 7) {
      const last = buffer[buffer.length - 1];
      buffer.push(last ? addDays(last, 1) : null);
    }
    weekRows.push(buffer);
  }

  return (
    <section className="card" style={{ padding: "1.5rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
      <header className="section-title">
        <h2>Upcoming Calendar</h2>
        <span>{format(range.start, "MMMM yyyy")}</span>
      </header>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "0.5rem", textAlign: "center", fontSize: "0.8rem", color: "var(--text-secondary)" }}>
        {weekDay.map((day) => (
          <div key={day} style={{ paddingBottom: "0.4rem", letterSpacing: "0.08em", textTransform: "uppercase" }}>
            {day}
          </div>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, minmax(0, 1fr))", gap: "0.5rem" }}>
        {weekRows.flatMap((row, idx) =>
          row.map((day, index) => {
            const key = day ? day.toISOString().slice(0, 10) : undefined;
            const items = key ? events[key] ?? [] : [];
            const current = day ? format(day, "d") : "";
            const today = day && isToday(day);
            const hasEvent = items.length > 0;
            return (
              <div
                key={`${idx}-${index}`}
                style={{
                  minHeight: 94,
                  borderRadius: "var(--radius-sm)",
                  padding: "0.6rem",
                  border:
                    hasEvent && day
                      ? "1px solid rgba(255, 122, 24, 0.4)"
                      : "1px solid var(--border)",
                  background:
                    hasEvent && day
                      ? "linear-gradient(160deg, rgba(255, 122, 24, 0.18), rgba(20, 20, 20, 0.85))"
                      : "rgba(20, 20, 20, 0.55)",
                  position: "relative",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.45rem",
                  color: hasEvent ? "var(--text-primary)" : "var(--text-secondary)"
                }}
              >
                <span
                  style={{
                    display: "block",
                    fontWeight: 600,
                    color: today ? "var(--accent)" : undefined
                  }}
                >
                  {current}
                </span>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.3rem", fontSize: "0.75rem" }}>
                  {items.map((item) => (
                    <span key={item.id} style={{ textAlign: "left" }}>
                      <strong style={{ color: "var(--text-primary)", fontWeight: 600 }}>
                        {item.title}
                      </strong>
                      <br />
                      <span style={{ color: "var(--accent)" }}>{item.type === "movie" ? "Film" : "Series"}</span>
                    </span>
                  ))}
                </div>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}
