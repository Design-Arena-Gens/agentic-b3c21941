import { Suggestion } from "../lib/types";
import { formatDate } from "../lib/utils";

interface SuggestionCardProps {
  suggestion: Suggestion;
}

export function SuggestionCard({ suggestion }: SuggestionCardProps) {
  return (
    <article
      className="card"
      style={{
        padding: "1.3rem",
        display: "flex",
        flexDirection: "column",
        gap: "0.85rem",
        background: "radial-gradient(circle at top right, rgba(255, 122, 24, 0.18), #171717 55%)",
        border: "1px solid rgba(255, 122, 24, 0.2)"
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <div className="badge" style={{ background: "rgba(255, 122, 24, 0.22)" }}>
            Suggested {suggestion.type === "movie" ? "Film" : "Series"}
          </div>
          <h3 style={{ fontSize: "1.05rem", marginTop: "0.6rem" }}>{suggestion.title}</h3>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 48,
            height: 48,
            borderRadius: "16px",
            background: "rgba(255, 122, 24, 0.12)",
            border: "1px solid rgba(255, 122, 24, 0.3)",
            color: "var(--accent)",
            fontWeight: 600
          }}
        >
          {Math.round(suggestion.score)}
        </div>
      </div>

      <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", lineHeight: 1.5 }}>
        {suggestion.overview}
      </p>

      <div style={{ fontSize: "0.85rem", color: "var(--text-secondary)", display: "flex", flexDirection: "column", gap: "0.4rem" }}>
        <span>
          <strong style={{ color: "var(--text-primary)" }}>Why:</strong> {suggestion.reason}
        </span>
        <span>
          <strong style={{ color: "var(--text-primary)" }}>Landing:</strong> {formatDate(suggestion.releaseDate)} on {suggestion.platform}
        </span>
      </div>
    </article>
  );
}
