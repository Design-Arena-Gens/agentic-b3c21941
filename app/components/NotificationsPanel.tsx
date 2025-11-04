import { formatDistanceToNow } from "date-fns";
import { ContentItem } from "../lib/types";
import { formatDate } from "../lib/utils";

interface NotificationsPanelProps {
  releases: ContentItem[];
}

export function NotificationsPanel({ releases }: NotificationsPanelProps) {
  return (
    <section
      className="card"
      style={{
        padding: "1.5rem",
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        background: "linear-gradient(145deg, rgba(255, 122, 24, 0.2), rgba(15, 15, 15, 0.9))",
        border: "1px solid rgba(255, 122, 24, 0.3)"
      }}
    >
      <header className="section-title">
        <h2>Release Radar</h2>
        <span>{releases.length} alerts</span>
      </header>
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        {releases.map((item) => {
          const releaseDate = new Date(item.nextReleaseDate ?? item.releaseDate);
          return (
            <div
              key={item.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: "1rem",
                alignItems: "flex-start",
                borderBottom: "1px solid rgba(255, 255, 255, 0.06)",
                paddingBottom: "0.7rem"
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                <strong>{item.title}</strong>
                <span style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>
                  {item.type === "movie" ? "Film" : `${item.seasons ?? 1} seasons`} · {item.platform}
                </span>
                <span style={{ fontSize: "0.85rem", color: "var(--accent)" }}>
                  Arrives {formatDistanceToNow(releaseDate, { addSuffix: true })}
                </span>
              </div>
              <div style={{ textAlign: "right", color: "var(--text-secondary)", fontSize: "0.85rem" }}>
                <span style={{ display: "block", color: "var(--text-primary)", fontWeight: 500 }}>
                  {formatDate(releaseDate.toISOString())}
                </span>
                <span>Auto-remind 1 day prior</span>
              </div>
            </div>
          );
        })}
        {!releases.length && (
          <p style={{ color: "var(--text-secondary)", textAlign: "center" }}>
            You&apos;re all caught up. We&apos;ll notify you when fresh releases drop.
          </p>
        )}
      </div>
    </section>
  );
}
