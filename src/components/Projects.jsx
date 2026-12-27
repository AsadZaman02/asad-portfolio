
import "./Projects.css";


const projects = [
  {
    id: 1,
    title: "Solar Panel Optimization Using ML",
    description:
      "An intelligent solar tracking system that automatically adjusts the panel's orientation as the sun moves. An ESP32-connected camera detects the sun's position and sends signals to a motor mounted beneath the solar panel, allowing it to tilt toward the sun at the appropriate angle. The system also uses machine learning to analyze sunlight patterns, optimize panel positioning, and monitor power generation.",
    technologies: ["Python", "Machine Learning", "IoT"],
  },
  {
    id: 2,
    title: "Personal Portfolio Website",
    description:
      "A responsive personal portfolio built with React to showcase my projects, technical skills, and professional experience.",
    technologies: ["React", "JavaScript", "CSS"],
  },
];


function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="projects-container">

        <h2>My Projects</h2>

        <p className="projects-subtitle">
          Some things I've built and worked on.
        </p>

        <div className="projects-grid">

          {projects.map((project) => (
            <div className="project-card" key={project.id}>

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="project-tech">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
export default Projects;
