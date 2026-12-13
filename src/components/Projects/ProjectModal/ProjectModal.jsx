import { useEffect, useRef, useState } from "react";
import "./ProjectModal.css";
import Status from "../Status/Status";

// **phrase** in an overview paragraph renders in bold
const withBold = (text) =>
  text.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));

export default function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null);
  const [index, setIndex] = useState(0);
  const { shots } = project;
  const count = shots.length;

  // A native modal dialog brings focus trapping, Escape to close and the backdrop
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog.open) dialog.showModal();
  }, []);

  const close = () => dialogRef.current.close();
  const step = (delta) => setIndex((current) => (current + delta + count) % count);

  const handleKeyDown = (event) => {
    if (count < 2) return;
    if (event.key === "ArrowLeft") step(-1);
    if (event.key === "ArrowRight") step(1);
  };

  return (
    <dialog
      ref={dialogRef}
      className="project-modal"
      aria-labelledby="project-modal-title"
      onClose={onClose}
      onKeyDown={handleKeyDown}
      onClick={(event) => {
        if (event.target === event.currentTarget) close(); // click on the backdrop
      }}
    >
      <div className="modal-inner">
        <header className="modal-head">
          <div>
            <h3 id="project-modal-title">{project.title}</h3>
            <div className="modal-meta">
              <Status live={project.live} />
              <span className="role">{project.role}</span>
            </div>
          </div>
          <button type="button" className="icon-btn" onClick={close} aria-label="Close project details">
            ✕
          </button>
        </header>

        <div className="modal-grid">
          <div className="modal-media">
            <div className="stage">
              {count > 0 && (
                <img src={shots[index]} alt={`${project.title} screenshot ${index + 1} of ${count}`} />
              )}
              {count > 1 && (
                <>
                  <button type="button" className="icon-btn nav-btn prev" onClick={() => step(-1)} aria-label="Previous image">
                    ←
                  </button>
                  <button type="button" className="icon-btn nav-btn next" onClick={() => step(1)} aria-label="Next image">
                    →
                  </button>
                  <span className="counter">
                    {index + 1} / {count}
                  </span>
                </>
              )}
            </div>
            {count > 1 && (
              <div className="thumbs">
                {shots.map((shot, i) => (
                  <button
                    key={shot}
                    type="button"
                    className="thumb"
                    onClick={() => setIndex(i)}
                    aria-label={`Show image ${i + 1}`}
                    aria-current={i === index ? "true" : undefined}
                  >
                    <img src={shot} alt="" loading="lazy" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="modal-body">
            <h4 className="label">Overview</h4>
            {project.long.map((text) => (
              <p key={text}>{withBold(text)}</p>
            ))}
          </div>

          <aside className="modal-aside" aria-label="Project facts">
            {project.figures && (
              <dl className="figures">
                {project.figures.map(([value, label]) => (
                  <div key={label}>
                    <dt className="label">{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            )}
            <div className="aside-block">
              <h4 className="label">Built with</h4>
              <ul className="stack">
                {project.stack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </div>
            <div className="aside-block">
              <h4 className="label">Code</h4>
              <div className="repos">
                {project.repos ? (
                  project.repos.map(([label, href]) => (
                    <a key={href} href={href} target="_blank" rel="noopener noreferrer">
                      {label} ↗
                    </a>
                  ))
                ) : (
                  <span>Private repository</span>
                )}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </dialog>
  );
}
