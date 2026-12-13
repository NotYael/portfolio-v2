import { useEffect, useRef, useState } from "react";
import "./Rail.css";

const EMAIL = "contactdanyael@gmail.com";
const RESUME = "https://drive.google.com/file/d/1g2i_3h2NgKefqh5CxKGNNXaHbIP08FNi/view?usp=sharing";
const SECTIONS = [
  ["about", "About"],
  ["work", "Work"],
  ["experience", "Experience"],
];

// The section in view: the last one whose top has passed 35% of the viewport, or the last
// section at the very bottom of the page (it can be too short to ever reach that line).
// Worked out from the scroll position every frame, so fast scrolls and jumps can't skip it.
function useActiveSection() {
  const [active, setActive] = useState(SECTIONS[0][0]);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.35;
      let current = SECTIONS[0][0];
      for (const [id] of SECTIONS) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= line) current = id;
      }
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      setActive(atBottom ? SECTIONS[SECTIONS.length - 1][0] : current);
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);

  return active;
}

export default function Rail() {
  const active = useActiveSection();
  const [copyLabel, setCopyLabel] = useState("Copy");
  const emailRef = useRef(null);

  const copyEmail = () => {
    // Fall back to selecting the address when the clipboard is unavailable or refused
    const selectEmail = () => {
      const range = document.createRange();
      range.selectNodeContents(emailRef.current);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      setCopyLabel("Press Ctrl+C");
    };
    if (!navigator.clipboard) return selectEmail();
    navigator.clipboard.writeText(EMAIL).then(() => {
      setCopyLabel("Copied");
      setTimeout(() => setCopyLabel("Copy"), 1800);
    }, selectEmail);
  };

  return (
    <aside className="rail">
      <div className="photo">
        <img
          className="avatar"
          src="/me.jpg"
          alt="Yael in a University of the Philippines graduation gown"
          width="720"
          height="720"
        />
      </div>
      <div className="intro">
        <div className="label">Software Engineer · Metro Manila</div>
        <h1>
          Danyael
          <br />
          <span>Dela Cruz</span>
        </h1>
        <p className="lede">
          Full-stack engineer with a focus on the backend: PostgreSQL data modelling, access
          control and automated testing for web and mobile products.
        </p>
        <p className="now">
          <span className="dot" aria-hidden="true" />
          Open to Junior / Associate Software Engineer roles
        </p>
      </div>
      <nav className="toc" aria-label="Sections">
        {SECTIONS.map(([id, label]) => (
          <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined}>
            {label}
          </a>
        ))}
      </nav>
      <div className="reach">
        <a className="btn solid resume" href={RESUME} target="_blank" rel="noopener noreferrer">
          Résumé ↗
        </a>
        <div className="email">
          <a href={`mailto:${EMAIL}`} ref={emailRef}>
            {EMAIL}
          </a>
          <button className="btn" type="button" onClick={copyEmail}>
            {copyLabel}
          </button>
        </div>
        <div className="socials">
          <a href="https://www.linkedin.com/in/danyael-dela-cruz/" target="_blank" rel="noopener noreferrer">
            LinkedIn ↗
          </a>
          <a href="https://github.com/NotYael" target="_blank" rel="noopener noreferrer">
            GitHub ↗
          </a>
          <a href="https://www.instagram.com/yael.dev/" target="_blank" rel="noopener noreferrer">
            Instagram ↗
          </a>
        </div>
      </div>
    </aside>
  );
}
