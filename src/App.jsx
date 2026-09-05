import { useState, useEffect, useRef } from "react";
import "./App.css";
import Header from "./components/Header/Header";
import Greeting from "./components/Greeting/Greeting";
import ContactMe from "./components/ContactMe/ContactMe";
import About from "./components/About/About";
import Projects from "./components/Projects/Projects";
import Experience from "./components/Experience/Experience";

const SECTION_IDS = ["about", "projects", "experience"];

function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [currentSection, setCurrentSection] = useState("about");
  const contentRightRef = useRef(null);
  const isScrollingRef = useRef(false);
  const scrollTimeoutRef = useRef(null);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  // Apply theme class to document body
  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.remove("light-theme");
    } else {
      document.body.classList.add("light-theme");
    }
  }, [isDarkMode]);

  // Track scroll position to update current section
  useEffect(() => {
    const container = contentRightRef.current;
    if (!container) return;

    const handleScroll = () => {
      if (isScrollingRef.current) return;

      const containerTop = container.getBoundingClientRect().top;
      // A section becomes current once its top crosses this line
      const threshold = container.clientHeight * 0.3;
      // The last section can be too short to ever cross the line, so let
      // hitting the bottom of the container select it
      const atBottom =
        container.scrollHeight - container.scrollTop - container.clientHeight <
        2;

      let current = SECTION_IDS[0];

      if (atBottom) {
        current = SECTION_IDS[SECTION_IDS.length - 1];
      } else {
        SECTION_IDS.forEach((id) => {
          const section = document.getElementById(id);
          if (
            section &&
            section.getBoundingClientRect().top - containerTop <= threshold
          ) {
            current = id;
          }
        });
      }

      setCurrentSection(current);
    };

    handleScroll();
    container.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      container.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    const container = contentRightRef.current;
    if (!section || !container) return;

    // Distance from the top of the scroll container to the top of the section
    const offset =
      section.getBoundingClientRect().top -
      container.getBoundingClientRect().top;
    const scrollTo = container.scrollTop + offset - 20;

    // Immediately update the current section when button is clicked
    setCurrentSection(sectionId);

    // Prevent scroll listener from interfering
    isScrollingRef.current = true;
    clearTimeout(scrollTimeoutRef.current);

    container.scrollTo({
      top: scrollTo,
      behavior: "smooth",
    });

    // Re-enable scroll detection after animation
    scrollTimeoutRef.current = setTimeout(() => {
      isScrollingRef.current = false;
    }, 1000);
  };

  return (
    <div className="app">
      <Header
        isDarkMode={isDarkMode}
        toggleTheme={toggleTheme}
        scrollToSection={scrollToSection}
        currentSection={currentSection}
      />
      <div className="content">
        <div className="content-left">
          <Greeting />
          <ContactMe />
        </div>
        <div className="content-right" ref={contentRightRef}>
          <div id="about">
            <About />
          </div>
          <div className="line" />
          <div id="projects">
            <Projects />
          </div>
          <div className="line" />
          <div id="experience">
            <Experience />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
