import "./ProjectCard.css";
import TechBubbles from "../TechBubbles/TechBubbles";
import RepositoryLinks from "../RepositoryLinks/RepositoryLinks";

// Bubbles past this collapse into a "+N" chip; the rest show in the modal
const CARD_TECHNOLOGY_LIMIT = 3;

export default function ProjectCard({ project, onSelect }) {
  const handleKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelect();
    }
  };

  return (
    <div
      className="project-card"
      role="button"
      tabIndex={0}
      onClick={onSelect}
      onKeyDown={handleKeyDown}
    >
      <img
        src={project.image_link}
        alt={project.title}
        className="project-card-image"
      />
      <div className="project-card-content">
        <span className="project-card-title">{project.title}</span>
        <span className="project-card-short-description">
          {project.short_description}
        </span>
        <div className="project-card-footer">
          <TechBubbles
            technologies={project.technologies}
            limit={CARD_TECHNOLOGY_LIMIT}
          />
          <RepositoryLinks repositoryLink={project.repository_link} />
        </div>
      </div>
    </div>
  );
}
