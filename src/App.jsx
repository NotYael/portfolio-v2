import "./App.css";
import Rail from "./components/Rail/Rail";
import About from "./components/About/About";
import Projects from "./components/Projects/Projects";
import Experience from "./components/Experience/Experience";

function App() {
  return (
    <div className="page">
      <Rail />
      <main>
        <About />
        <Projects />
        <Experience />
        <footer className="footer">
          <span className="label">© {new Date().getFullYear()} Danyael Dela Cruz</span>
          <a className="label" href="#about">
            Back to top ↑
          </a>
        </footer>
      </main>
    </div>
  );
}

export default App;
