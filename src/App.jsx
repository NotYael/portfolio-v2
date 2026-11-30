import { useState, useEffect, useRef } from "react";
import "./App.css";
import Header from "./components/Header/Header";
import Greeting from "./components/Greeting/Greeting";
import ContactMe from "./components/ContactMe/ContactMe";
import About from "./components/About/About";
import Projects from "./components/Projects/Projects";
import Experience from "./components/Experience/Experience";

const SECTION_IDS = ["about", "projects", "experience"];
// Must match the single-column breakpoint in the CSS
const MOBILE_QUERY = "(max-width: 1024px)";

function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [currentSection, setCurrentSection] = useState("about");
  const [isMobile, setIsMobile] = useState(
    () => window.matchMedia(MOBILE_QUERY).matches
  );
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

  // On mobile the page scrolls as a whole; on desktop the right column does
  useEffect(() => {
    const mediaQuery = window.matchMedia(MOBILE_QUERY);
    const handleChange = (event) => setIsMobile(event.matches);

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  // On desktop only the right column scrolls, so wheel scrolling anywhere
  // else on the page (the greeting, the header) is forwarded to it
  useEffect(() => {
    if (isMobile) return;
    const container = contentRightRef.current;
    if (!container) return;

    const handleWheel = (event) => {
      // The right column, and the project modal inside it, scroll natively
      if (container.contains(event.target)) return;
      // Leave ctrl + wheel (zoom) to the browser
      if (event.ctrlKey) return;

      // Some mice report lines or pages rather than pixels
      let delta = event.deltaY;
      if (event.deltaMode === WheelEvent.DOM_DELTA_LINE) delta *= 16;
      if (event.deltaMode === WheelEvent.DOM_DELTA_PAGE) {
        delta *= container.clientHeight;
      }

      container.scrollBy({ top: delta });
    };

    window.addEventListener("wheel", handleWheel, { passive: true });
    return () => window.removeEventListener("wheel", handleWheel);
  }, [isMobile]);

  // Track scroll position to update current section
  useEffect(() => {
    const container = contentRightRef.current;
    if (!container) return;

    const scroller = isMobile ? window : container;

    // Whichever element scrolls, describe it the same way
    const readScroller = () =>
      isMobile
        ? {
            top: 0,
            height: window.innerHeight,
            scrollTop: window.scrollY,
            scrollHeight: document.documentElement.scrollHeight,
          }
        : {
            top: container.getBoundingClientRect().top,
            height: container.clientHeight,
            scrollTop: container.scrollTop,
            scrollHeight: container.scrollHeight,
          };

    const handleScroll = () => {
      if (isScrollingRef.current) return;

      const { top, height, scrollTop, scrollHeight } = readScroller();
      // A section becomes current once its top crosses this line
      const threshold = height * 0.3;
      // The last section can be too short to ever cross the line, so let
      // hitting the bottom of the container select it
      const atBottom = scrollHeight - scrollTop - height < 2;

      let current = SECTION_IDS[0];

      if (atBottom) {
        current = SECTION_IDS[SECTION_IDS.length - 1];
      } else {
        SECTION_IDS.forEach((id) => {
          const section = document.getElementById(id);
          if (
            section &&
            section.getBoundingClientRect().top - top <= threshold
          ) {
            current = id;
          }
        });
      }

      setCurrentSection(current);
    };

    handleScroll();
    scroller.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      scroller.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [isMobile]);

  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    const container = contentRightRef.current;
    if (!section || !container) return;

    const scroller = isMobile ? window : container;
    // Distance from the top of the scroll container to the top of the section
    const containerTop = isMobile
      ? 0
      : container.getBoundingClientRect().top;
    const scrollTop = isMobile ? window.scrollY : container.scrollTop;
    const offset = section.getBoundingClientRect().top - containerTop;
    const scrollTo = scrollTop + offset - 20;

    // Immediately update the current section when button is clicked
    setCurrentSection(sectionId);

    // Prevent scroll listener from interfering
    isScrollingRef.current = true;
    clearTimeout(scrollTimeoutRef.current);

    scroller.scrollTo({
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
