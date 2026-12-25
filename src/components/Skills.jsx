
import "./Skills.css";

const skillCategories = [
  {
    number: "01",
    title: "Programming",
    skills: ["Python", "JavaScript", "SQL", "HTML"],
  },
  {
    number: "02",
    title: "Frontend Development",
    skills: ["React", "Bootstrap", "Responsive Design"],
  },
  {
    number: "03",
    title: "Data & AI",
    skills: ["Power BI", "DAX", "Machine Learning", "Data Analysis"],
  },
  {
    number: "04",
    title: "Tools & Technologies",
    skills: ["Git", "GitHub", "Linux", "Wireshark", "VS Code"],
  },
];

function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="skills-container">

        <div className="skills-heading">
          <p className="section-label">MY EXPERTISE</p>
          <h2>Technical <span>Skills.</span></h2>
          <p>
            Technologies and tools I'm familiar with
            and continuously improving.
          </p>
        </div>

        <div className="skills-grid">
          {skillCategories.map((category) => (
            <div className="skill-card" key={category.number}>

              <span className="skill-number">
                {category.number}
              </span>

              <h3>{category.title}</h3>

              <div className="skill-tags">
                {category.skills.map((skill) => (
                  <span className="skill-tag" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;
