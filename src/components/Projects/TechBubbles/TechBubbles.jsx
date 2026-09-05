import "./TechBubbles.css";

/**
 * Renders technology bubbles. Pass `limit` to keep them on a single row -
 * anything past the limit collapses into a "+N" chip.
 */
export default function TechBubbles({ technologies, limit }) {
  if (!technologies || technologies.length === 0) return null;

  const shown = limit ? technologies.slice(0, limit) : technologies;
  const hiddenCount = technologies.length - shown.length;

  return (
    <div className={`tech-bubbles ${limit ? "tech-bubbles-single-row" : ""}`}>
      {shown.map((technology) => (
        <span key={technology}>{technology}</span>
      ))}
      {hiddenCount > 0 && <span className="tech-bubble-more">+{hiddenCount}</span>}
    </div>
  );
}
