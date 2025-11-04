import { ContentItem } from "../lib/types";
import { ContentCard } from "./ContentCard";

interface TrackingBoardProps {
  items: ContentItem[];
}

export function TrackingBoard({ items }: TrackingBoardProps) {
  const watching = items.filter((item) => item.status === "watching");
  const upcoming = items.filter((item) => item.status === "upcoming");
  const watched = items.filter((item) => item.status === "watched");

  return (
    <section className="container" style={{ display: "flex", flexDirection: "column", gap: "2.5rem", paddingBottom: "3rem" }}>
      <div id="up-next">
        <header className="section-title">
          <h2>Currently Tracking</h2>
          <span>{watching.length} active</span>
        </header>
        <div className="grid">
          {watching.map((item) => (
            <ContentCard key={item.id} item={item} highlight="watching" />
          ))}
        </div>
      </div>

      <div>
        <header className="section-title">
          <h2>Upcoming Premieres</h2>
          <span>{upcoming.length} queued</span>
        </header>
        <div className="grid">
          {upcoming.map((item) => (
            <ContentCard key={item.id} item={item} highlight="upcoming" />
          ))}
        </div>
      </div>

      <div>
        <header className="section-title">
          <h2>Recently Watched</h2>
          <span>{watched.length} logged</span>
        </header>
        <div className="grid">
          {watched.map((item) => (
            <ContentCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
