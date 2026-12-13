import "./ProjectCard.css";
import Status from "../Status/Status";

export default function ProjectCard({ project, onOpen }) {
  const [cover] = project.shots;

  return (
    <article className="project-card">
      <div className="cover">
        {cover ? (
          <img src={cover} alt={`Screenshot of ${project.title}`} loading="lazy" />
        ) : (
          <span className="cover-placeholder">{project.title}</span>
        )}
        {project.shots.length > 1 && <span className="count">{project.shots.length} images</span>}
      </div>
      <div className="card-top">
        <h3>
          <button type="button" className="open" onClick={onOpen}>
            {project.title}
          </button>
        </h3>
        <Status live={project.live} />
      </div>
      <p className="short">{project.short}</p>
      <ul className="stack">
        {project.stack.map((tech) => (
          <li key={tech}>{tech}</li>
        ))}
      </ul>
    </article>
  );
}
