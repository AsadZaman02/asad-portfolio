
import { useState, useEffect } from "react";
import "./Navbar.css";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);

      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

      const progress = docHeight > 0
        ? (scrollTop / docHeight) * 100
        : 0;

      setScrollProgress(progress);

      const sections = [
        "home",
        "about",
        "skills",
        "projects",
        "experience",
        "education",
        "certifications",
        "contact",
      ];

      let currentSection = "home";

      sections.forEach((section) => {
        const element = document.getElementById(section);

        if (element && element.getBoundingClientRect().top <= 150) {
          currentSection = section;
        }
      });

      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div
        className="scroll-progress"
        style={{ width: `${scrollProgress}%` }}
      />

      <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>

        <div className="navbar-logo">
          ASAD<span>.</span>
        </div>

        <button
          className="navbar-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
          <ul className="navbar-links">
            <li>
              <a href="#home" className={activeSection === "home" ? "active" : ""} onClick={closeMenu}>
                Home
              </a>
            </li>

            <li>
              <a href="#about" className={activeSection === "about" ? "active" : ""} onClick={closeMenu}>
                About
              </a>
            </li>

            <li>
              <a href="#skills" className={activeSection === "skills" ? "active" : ""} onClick={closeMenu}>
                Skills
              </a>
            </li>

            <li>
              <a href="#projects" className={activeSection === "projects" ? "active" : ""} onClick={closeMenu}>
                Projects
              </a>
            </li>

            <li>
              <a href="#experience" className={activeSection === "experience" ? "active" : ""} onClick={closeMenu}>
                Experience
              </a>
            </li>

            <li>
              <a href="#education" className={activeSection === "education" ? "active" : ""} onClick={closeMenu}>
                Education
              </a>
            </li>

            <li>
              <a href="#certifications" className={activeSection === "certifications" ? "active" : ""} onClick={closeMenu}>
                Certifications
              </a>
            </li>

            <li>
              <a href="#contact" className={activeSection === "contact" ? "active" : ""} onClick={closeMenu}>
                Contact
              </a>
            </li>
          </ul>
        </div>

        <a href="#contact" className="navbar-button">
          Let's Talk ↗
        </a>

      </nav>
    </>
  );
}

export default Navbar;
