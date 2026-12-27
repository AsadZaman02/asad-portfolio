
import "./About.css";

function About() {
  return (
    <section className="about" id="about">
      <div className="about-container">

        <div className="about-heading">
          <p className="section-label">GET TO KNOW ME</p>
          <h2>About <span>Me.</span></h2>
        </div>

        <div className="about-content">

          <div className="about-text">
            <h3>
              Turning ideas into
              <span> digital solutions.</span>
            </h3>

            <p>
              I'm Asad Zaman, a Computer Science graduate
              with an interest in software engineering,
              artificial intelligence, and data-driven solutions.
            </p>

            <p>
              My experience spans technical support,
              research, project coordination, and building
              digital solutions. I enjoy understanding
              complex problems and finding practical ways
              to solve them through technology.
            </p>

            <p>
              Currently, I'm focused on strengthening my
              software development skills and exploring
              opportunities in AI engineering.
            </p>

            <a href="#contact" className="about-link">
              Let's connect ↗
            </a>
          </div>

          <div className="about-details">

            <div className="detail-card">
              <a href="#education" className="about-link">
              <span className="detail-number">01</span>
              <h4>Education</h4>
              <p>BS Computer Science</p>
              <small>SZABIST University, Islamabad</small>
              </a>
            </div>

            <div className="detail-card">
              <a href="#experience" className="about-link">
              <span className="detail-number">02</span>
              <h4>Experience</h4>
              <p>Technical & Research Roles</p>
              <small>PTCL · IDR · SkySol Technologies</small>
               </a>
            </div>

            <div className="detail-card">
              <span className="detail-number">03</span>
              <h4>Interests</h4>
              <p>Software & Artificial Intelligence</p>
              <small>Python · React · Data Science</small>
            </div>

            <div className="detail-card">
              <span className="detail-number">04</span>
              <h4>Based In</h4>
              <p>Islamabad, Pakistan</p>
              <small>Open to global opportunities</small>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
