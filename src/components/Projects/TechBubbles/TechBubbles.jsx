import { useLayoutEffect, useRef, useState } from "react";
import "./TechBubbles.css";
import TECH_ICONS from "./techIcons";

// Card icon sizes, matching TechBubbles.css, used to work out how many fit
const ICON_SIZE = 28;
const ICON_GAP = 6;
const MORE_CHIP_WIDTH = 40;

function TechIcon({ icon }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={icon.path} />
    </svg>
  );
}

/** How many of `iconCount` icons fit in `width`, leaving room for "+N" if needed. */
function countThatFits(width, iconCount, total) {
  const fits = (count) => {
    const needsChip = total > count;
    const used =
      count * (ICON_SIZE + ICON_GAP) + (needsChip ? MORE_CHIP_WIDTH : -ICON_GAP);
    return used <= width;
  };

  let count = iconCount;
  while (count > 0 && !fits(count)) count--;
  return count;
}

/**
 * One row of icons for a project card: as many as fit (at most `limit`),
 * with everything else, including technologies without an icon, counted in
 * a "+N" chip.
 */
function TechIconRow({ technologies, limit }) {
  const rowRef = useRef(null);
  const [width, setWidth] = useState(null);

  useLayoutEffect(() => {
    const row = rowRef.current;
    if (!row) return;

    const observer = new ResizeObserver(([entry]) =>
      setWidth(entry.contentRect.width)
    );
    observer.observe(row);
    return () => observer.disconnect();
  }, []);

  const withIcons = technologies.filter((technology) => TECH_ICONS[technology]);
  const iconCount = limit ? Math.min(limit, withIcons.length) : withIcons.length;
  // Until the row has been measured, show up to the limit
  const shownCount =
    width === null
      ? iconCount
      : countThatFits(width, iconCount, technologies.length);
  const shown = withIcons.slice(0, shownCount);
  const hidden = technologies.filter((technology) => !shown.includes(technology));

  return (
    <div className="tech-bubbles tech-bubbles-icons" ref={rowRef}>
      {shown.map((technology) => (
        <span
          key={technology}
          className="tech-bubble tech-bubble-icon"
          role="img"
          aria-label={technology}
          title={technology}
        >
          <TechIcon icon={TECH_ICONS[technology]} />
        </span>
      ))}
      {hidden.length > 0 && (
        <span className="tech-bubble tech-bubble-more" title={hidden.join(", ")}>
          +{hidden.length}
        </span>
      )}
    </div>
  );
}

/**
 * Renders technology bubbles: each technology's icon and name, or just the
 * name when it has no icon. With `iconsOnly` (the project cards) it renders a
 * single row of icons instead; see TechIconRow.
 */
export default function TechBubbles({ technologies, limit, iconsOnly = false }) {
  if (!technologies || technologies.length === 0) return null;

  if (iconsOnly) {
    return <TechIconRow technologies={technologies} limit={limit} />;
  }

  return (
    <div className="tech-bubbles">
      {technologies.map((technology) => (
        <span key={technology} className="tech-bubble">
          {TECH_ICONS[technology] && <TechIcon icon={TECH_ICONS[technology]} />}
          {technology}
        </span>
      ))}
    </div>
  );
}
