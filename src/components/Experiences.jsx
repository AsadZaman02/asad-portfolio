
import "./Experiences.css";


const experiences = [
  {
    id: 1,
    role: "Research Analyst",
    company: "Insights Driven Research (IDR)",
    period: "January 2026 – Present",
    description:
      "Contribute to end-to-end research projects, covering data collection, analysis, and insight generation. Transform complex findings into clear reports, dashboards, and presentations. Coordinate scheduling, follow-ups, and CRM tracking while collaborating with US-based teams.",
  },
  {
    id: 2,
    role: "Technical Support Associate",
    company: "PTCL",
    period: "August 2025 – December 2025",
    description:
      "Provided Level 1 and Level 2 technical support within a Network Operations Centre (NOC), troubleshooting configuration and network-related issues. Prepared technical reports focused on data accuracy, network monitoring, and performance tracking.",
  },
  {
    id: 3,
    role: "Project Manager",
    company: "SkySol Technologies",
    period: "August 2025 – Present",
    description:
      "Managed and coordinated a six-member team responsible for delivering web and mobile application projects at SkySol Technologies. Oversaw project planning, task allocation, progress monitoring, and team communication to ensure efficient project execution. Collaborated with developers and team members to understand project requirements, address implementation challenges, and coordinate development activities from planning through delivery.",
  },
  {
    id: 4,
    role: "Computer Engineer Intern",
    company: "NESCOM / NECOP",
    period: "July 2023 – August 2023",
    description:
      "Developed and tested Convolutional Neural Network (CNN) models for object and face recognition. Experimented with pose estimation algorithms using Pandas and Matplotlib for data processing and visualization. Documented AI experiments and testing procedures.",
  },
  {
    id: 5,
    role: "Media Director (Volunteer)",
    company: "Bunyaad",
    period: "March 2023 – Present",
    description:
      "Increased digital engagement by 30% through data-driven content planning. Collaborated with external partners and supported community welfare initiatives through food, clothing, and ration distribution drives.",
  },
];


function Experience() {
  return (
    <section id="experience" className="experience">
      <div className="experience-container">
        <h2>Professional Experience</h2>

        <p className="experience-subtitle">
          My professional journey and the experience I've gained along the way.
        </p>

        <div className="experience-list">
          {experiences.map((item) => (
            <div className="experience-card" key={item.id}>
              <div className="experience-header">
                <div>
                  <h3>{item.role}</h3>
                  <h4>{item.company}</h4>
                </div>

                <span className="experience-period">
                  {item.period}
                </span>
              </div>

              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
