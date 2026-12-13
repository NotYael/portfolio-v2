import { useState } from "react";
import "./Projects.css";
import { projects } from "../../../info";
import ProjectCard from "./ProjectCard/ProjectCard";
import ProjectModal from "./ProjectModal/ProjectModal";

export default function Projects() {
  const [openProject, setOpenProject] = useState(null);

  return (
    <section id="work" aria-labelledby="work-heading">
      <div className="sec-head">
        <h2 id="work-heading">Selected work</h2>
        <span className="label">{projects.length} projects · newest first</span>
      </div>
      <div className="project-grid">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} onOpen={() => setOpenProject(project)} />
        ))}
      </div>
      {openProject && <ProjectModal project={openProject} onClose={() => setOpenProject(null)} />}
    </section>
  );
}
