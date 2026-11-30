import "./ProgressBadge.css";

/** Marks a project that is still being built. Renders nothing otherwise. */
export default function ProgressBadge({ inProgress }) {
  if (!inProgress) return null;

  return <span className="progress-badge">In progress</span>;
}
