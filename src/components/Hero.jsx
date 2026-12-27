
import { useState, useEffect } from "react";
import "./Hero.css";

function Hero() {
      const roles = [
        "AI Enthusiast",
        "Software Developer",
        "Data Analyst",
        "Project Coordinator",
      ];

      const [roleIndex, setRoleIndex] = useState(0);
      const [displayText, setDisplayText] = useState("");
      const [isDeleting, setIsDeleting] = useState(false);

            useEffect(() => {
        const currentRole = roles[roleIndex];
        let timeout;

        if (!isDeleting && displayText === currentRole) {
          timeout = setTimeout(() => {
            setIsDeleting(true);
          }, 1200);
        } 
        else if (isDeleting && displayText === "") {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        } 
        else {
          timeout = setTimeout(() => {
            setDisplayText(
              isDeleting
                ? currentRole.substring(0, displayText.length - 1)
                : currentRole.substring(0, displayText.length + 1)
            );
          }, isDeleting ? 50 : 100);
        }

        return () => clearTimeout(timeout);
}, [displayText, isDeleting, roleIndex]);

  return (
    <section className="hero" id="home">
      <div className="hero-content">

        <p className="hero-tag">
          <span className="status-dot"></span>
          AVAILABLE FOR OPPORTUNITIES
        </p>

        <h1>
          Building Intelligent
          <br />
          <span>Experiences.</span>
        </h1>

        <h2>
          I'm Asad Zaman.
        </h2>
        <h3 className="typing-text">
          {displayText}
          <span className="typing-cursor">|</span>
        </h3>

        <p className="hero-description">
           I'm a Computer Science graduate exploring the intersection
            of Artificial Intelligence and Software Engineering.
            Passionate about developing intelligent applications
            and turning ideas into practical solutions.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            Explore Projects ↗
          </a>

          <a href="#contact" className="secondary-btn">
            Contact Me
          </a>
        </div>

        <div className="hero-socials">
          <a href="https://github.com/AsadZaman02" target="_blank" rel="noreferrer">
            GitHub ↗
          </a>

          <a href="https://www.linkedin.com/in/asad--zaman/" target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
        </div>

      </div>

      <div className="hero-decoration">
        <div className="decoration-circle"></div>
        <div className="decoration-text">CREATIVE / TECHNICAL / INNOVATIVE</div>
      </div>
    </section>
  );
}

export default Hero;
