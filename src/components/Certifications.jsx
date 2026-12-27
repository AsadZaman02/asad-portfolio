
import "./Certifications.css";

const certifications = [
  {
    id: 1,
    title: "CompTIA A+",
    issuer: "Coursera",
  },
  {
    id: 2,
    title: "AWS Cloud Technical Essentials",
    issuer: "IBM",
  },
  {
    id: 3,
    title: "Data Analyst in Python",
    issuer: "DataCamp",
  },
];

function Certifications() {
  return (
    <section id="certifications" className="certifications">
      <div className="certifications-container">
        <h2>Certifications</h2>

        <p className="certifications-subtitle">
          Professional certifications and continuous learning.
        </p>

        <div className="certifications-grid">
          {certifications.map((cert) => (
            <div className="certification-card" key={cert.id}>
              <div className="certification-icon">✦</div>

              <h3>{cert.title}</h3>

              <p>{cert.issuer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certifications;
