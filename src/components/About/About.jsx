import "./About.css";
import { about } from "../../../info";
import { withBold } from "../../withBold";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading">
      <div className="sec-head">
        <h2 id="about-heading">About</h2>
      </div>
      <div className="about">
        {about.paragraphs.map((text) => (
          <p key={text}>{withBold(text)}</p>
        ))}
        <dl className="facts">
          {about.facts.map(([label, value]) => (
            <div key={label}>
              <dt className="label">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
