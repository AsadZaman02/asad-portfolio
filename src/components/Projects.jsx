
import "./Projects.css";

const projects = [
  {
    id: "01",
    title: "Solar Panel Optimization Using ML",
    category: "MACHINE LEARNING / IoT",
    description:
      "An intelligent solar tracking system that automatically adjusts panel orientation as the sun moves. An ESP32-connected camera detects the sun's position and sends signals to a motor beneath the solar panel. Machine learning analyzes sunlight patterns to optimize positioning and monitor power generation.",
    technologies: ["Python", "Machine Learning", "IoT", "ESP32"],
    status: "Completed",
  },
  {
    id: "02",
    title: "Personal Portfolio Website",
    category: "WEB DEVELOPMENT",
    description:
      "A responsive personal portfolio built with React to showcase my projects, technical skills, and professional experience. Features a modern dark interface, animated navigation, and interactive elements.",
    technologies: ["React", "JavaScript", "CSS"],
    status: "In Progress",
  },
];

function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="projects-container">

        <div className="projects-heading">
          <span className="projects-label">MY WORK</span>
          <h2>Featured <span>Projects.</span></h2>
          <p className="projects-subtitle">
            Ideas, experiments, and solutions I've worked on.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <div className="project-card" key={project.id}>

              <div className="project-top">
                <span className="project-number">{project.id}</span>
                <span className="project-status">
                  {project.status}
                </span>
              </div>

              <span className="project-category">
                {project.category}
              </span>

              <h3>{project.title}</h3>

              <p className="project-description">
                {project.description}
              </p>

              <div className="project-tech">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="project-footer">
                <span>Explore Project</span>
                <span className="project-arrow">↗</span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Projects;
