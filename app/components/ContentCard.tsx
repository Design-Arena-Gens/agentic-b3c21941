import { format } from "date-fns";
import { ContentItem } from "../lib/types";
import { formatDate } from "../lib/utils";

interface ContentCardProps {
  item: ContentItem;
  highlight?: "upcoming" | "watching";
}

export function ContentCard({ item, highlight }: ContentCardProps) {
  const displayDate = item.nextReleaseDate ?? item.releaseDate;

  return (
    <article
      className="card"
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        padding: "1.25rem",
        background: highlight ? "var(--gradient)" : "var(--surface)",
        border: highlight
          ? "1px solid rgba(255, 122, 24, 0.4)"
          : "1px solid var(--border)",
        minHeight: 260
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          <span className="badge" style={{ background: "rgba(255, 122, 24, 0.18)" }}>
            {item.type === "movie" ? "FILM" : "SERIES"}
          </span>
          <h3 style={{ fontSize: "1.1rem", fontWeight: 600 }}>{item.title}</h3>
        </div>
        {item.rating && (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
              gap: "0.25rem",
              color: "var(--accent)"
            }}
          >
            <span style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.06em" }}>
              Score
            </span>
            <strong style={{ fontSize: "1.2rem" }}>{item.rating.toFixed(1)}</strong>
          </div>
        )}
      </div>

      <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", lineHeight: 1.5 }}>
        {item.overview}
      </p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
        {item.genres.map((genre) => (
          <span
            key={genre}
            style={{
              padding: "0.45rem 0.85rem",
              borderRadius: "999px",
              border: "1px solid rgba(255, 255, 255, 0.06)",
              background: "rgba(255, 255, 255, 0.05)",
              fontSize: "0.75rem",
              color: "var(--text-secondary)",
              letterSpacing: "0.03em"
            }}
          >
            {genre}
          </span>
        ))}
      </div>

      <footer
        style={{
          marginTop: "auto",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          gap: "0.75rem",
          color: "var(--text-secondary)",
          fontSize: "0.85rem"
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "0.15rem" }}>
          <span style={{ color: "var(--text-primary)", fontWeight: 600 }}>
            {item.status === "watched" ? "Completed" : item.status === "watching" ? "In Progress" : "Coming Soon"}
          </span>
          <span>
            {item.status === "watched"
              ? `Released ${formatDate(item.releaseDate)}`
              : `Returns ${format(new Date(displayDate), "MMM d")}`}
          </span>
        </div>
        <div style={{ textAlign: "right" }}>
          <span style={{ display: "block", color: "var(--text-primary)", fontWeight: 600 }}>
            {item.platform}
          </span>
          {item.runtimeMinutes && <span>{item.runtimeMinutes} min</span>}
          {item.seasons && <span>{item.seasons} seasons</span>}
        </div>
      </footer>
    </article>
  );
}
