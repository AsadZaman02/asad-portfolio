
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">

        <p className="hero-tag">
          <span className="status-dot"></span>
          AVAILABLE FOR OPPORTUNITIES
        </p>

        <h1>
          Building Digital
          <br />
          <span>Experiences.</span>
        </h1>

        <h2>
          I'm Asad Zaman.
        </h2>

        <p className="hero-description">
          Computer Science graduate passionate about
          software engineering, artificial intelligence,
          and building technology that solves real-world problems.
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
          <a href="https://github.com/" target="_blank" rel="noreferrer">
            GitHub ↗
          </a>

          <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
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
