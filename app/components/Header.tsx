import Link from "next/link";

export function Header() {
  return (
    <header
      className="container"
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: "1rem",
        paddingTop: "2.5rem"
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
        <div className="badge">WatchFlow</div>
        <h1 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700 }}>
          Streamlined tracking for your screen time
        </h1>
        <p style={{ color: "var(--text-secondary)", maxWidth: 520 }}>
          Keep tabs on what you love, discover what&apos;s next, and stay ahead of upcoming
          releases with a cinematic dark experience.
        </p>
      </div>
      <nav style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
        <Link
          href="#up-next"
          style={{
            padding: "0.75rem 1.5rem",
            borderRadius: "var(--radius-md)",
            background: "var(--accent)",
            color: "#0f0f0f",
            fontWeight: 600,
            boxShadow: "0 10px 20px rgba(255, 122, 24, 0.25)",
            transition: "transform 0.2s ease, box-shadow 0.2s ease"
          }}
        >
          Upcoming
        </Link>
        <Link
          href="#suggestions"
          style={{
            padding: "0.75rem 1.3rem",
            borderRadius: "var(--radius-md)",
            border: "1px solid var(--border)",
            background: "rgba(20, 20, 20, 0.6)",
            fontWeight: 600,
            color: "var(--text-primary)",
            transition: "border 0.2s ease"
          }}
        >
          Suggestions
        </Link>
      </nav>
    </header>
  );
}
