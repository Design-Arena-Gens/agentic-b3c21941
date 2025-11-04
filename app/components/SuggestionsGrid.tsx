import { Suggestion } from "../lib/types";
import { SuggestionCard } from "./SuggestionCard";

interface SuggestionsGridProps {
  suggestions: Suggestion[];
}

export function SuggestionsGrid({ suggestions }: SuggestionsGridProps) {
  return (
    <section id="suggestions" className="container" style={{ display: "flex", flexDirection: "column", gap: "1.5rem", paddingBottom: "3rem" }}>
      <header className="section-title">
        <h2>Curated For You</h2>
        <span>Smart discovery based on your watch history</span>
      </header>
      <div className="grid">
        {suggestions.map((suggestion) => (
          <SuggestionCard key={suggestion.id} suggestion={suggestion} />
        ))}
      </div>
    </section>
  );
}
