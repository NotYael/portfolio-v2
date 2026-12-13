import "./Experience.css";
import { experience } from "../../../info";
import { withBold } from "../../withBold";

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading">
      <div className="sec-head">
        <h2 id="experience-heading">Experience</h2>
        <span className="label">Since 2023</span>
      </div>
      <ul className="jobs">
        {experience.map((job) => (
          <li key={job.id}>
            <div className="when">
              {job.dates}
              <br />
              {job.location}
            </div>
            <div className="job">
              <h3>
                {job.title} <span>at {job.company}</span>
              </h3>
              <p>{withBold(job.description)}</p>
              {job.stack.length > 0 && (
                <ul className="stack">
                  {job.stack.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
