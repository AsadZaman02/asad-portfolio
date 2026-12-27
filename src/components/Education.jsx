
import "./Education.css";

const education = [
  {
    id: 1,
    degree: "Bachelor of Science in Computer Science",
    institution: "SZABIST University, Islamabad",
    period: "September 2020 – August 2024",
    description:
      "Studied computer science with a focus on programming, software development, artificial intelligence, and data science. Completed a Final Year Project on Solar Panel Optimization using Machine Learning.",
  },
];

function Education() {
  return (
    <section id="education" className="education">
      <div className="education-container">
        <h2>Education</h2>

        <p className="education-subtitle">
          My academic background and learning journey.
        </p>

        <div className="education-list">
          {education.map((item) => (
            <div className="education-card" key={item.id}>
              <h3>{item.degree}</h3>
              <h4>{item.institution}</h4>
              <span>{item.period}</span>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;
