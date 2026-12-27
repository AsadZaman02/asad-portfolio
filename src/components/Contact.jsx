
import "./Contact.css";

function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="contact-container">
        <h2>Let's Work Together</h2>

        <p className="contact-subtitle">
          Have an opportunity, project, or idea?
          I'd love to hear from you.
        </p>

        <div className="contact-details">
          <a href="mailto:asadzaman849@gmail.com">
            <span>Email</span>
            asadzaman849@gmail.com
          </a>

          <a
            href="https://www.linkedin.com/in/asad--zaman/"
            target="_blank"
            rel="noreferrer"
          >
            <span>LinkedIn</span>
            Connect with me
          </a>

          <a
            href="https://github.com/AsadZaman02"
            target="_blank"
            rel="noreferrer"
          >
            <span>GitHub</span>
            View my repositories
          </a>
        </div>

        <p className="contact-footer">
          © 2026 Asad Zaman. All rights reserved.
        </p>
      </div>
    </section>
  );
}

export default Contact;
