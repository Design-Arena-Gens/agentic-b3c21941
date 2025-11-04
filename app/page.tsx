import { Header } from "./components/Header";
import { NotificationsPanel } from "./components/NotificationsPanel";
import { ReleaseCalendar } from "./components/ReleaseCalendar";
import { SuggestionsGrid } from "./components/SuggestionsGrid";
import { TrackingBoard } from "./components/TrackingBoard";
import { content } from "./lib/data";
import { buildCalendar, generateSuggestions, getUpcomingReleases } from "./lib/utils";

export default function Home() {
  const alerts = getUpcomingReleases(content);
  const suggestions = generateSuggestions(content);
  const calendar = buildCalendar(content);

  return (
    <main style={{ display: "flex", flexDirection: "column", gap: "3rem", paddingBottom: "5rem" }}>
      <Header />

      <section className="container" style={{ display: "grid", gap: "1.5rem", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
        <NotificationsPanel releases={alerts} />
        <ReleaseCalendar range={{ start: calendar.start, end: calendar.end }} events={calendar.events} />
      </section>

      <SuggestionsGrid suggestions={suggestions} />

      <TrackingBoard items={content} />
    </main>
  );
}
