export default function Contact() {
  return (
    <section className="page-container contact-page">
      <div className="page-header">
        <p className="eyebrow">Contact</p>
        <div className="staff-mark" aria-hidden="true" />

        <h1>Let's connect and discuss technology, projects, or opportunities.</h1>

        <p>
          I am interested in internships, entry-level opportunities,
          collaborative projects, and conversations about information systems
          and software development.
        </p>
      </div>

      <div className="contact-grid">
        <a href="mailto:mugabebertrand@gmail.com" className="contact-card">
          <span>Email</span>
          <h2>mugabebertrand@gmail.com</h2>
          <p>Send me a professional message.</p>
        </a>

        <a href="https://www.linkedin.com/in/jean-j-bertrand-mugabe" target="_blank" rel="noopener noreferrer" className="contact-card">
          <span>LinkedIn</span>
          <h2>Connect professionally</h2>
          <p>View my experience, education, and updates.</p>
        </a>

        <a href="https://github.com/mugabebertrand" target="_blank" rel="noopener noreferrer" className="contact-card">
          <span>GitHub</span>
          <h2>Explore my code</h2>
          <p>See my repositories and development progress.</p>
        </a>

        <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" download className="contact-card">
          <span>Resume</span>
          <h2>Download my resume</h2>
          <p>View or download my full resume (PDF).</p>
        </a>
      </div>
    </section>
  );
}