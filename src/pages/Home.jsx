import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      <section className="home-hero">
        <div className="hero-copy">
          <p className="eyebrow">Hello, I'm Jean Mugabe</p>

          <h1>
            Building practical technology for real people and organizations.
          </h1>

          <p className="hero-introduction">
            I am an Information Systems student with experience in web
            development, Firebase, React, and business technology. I enjoy
            transforming ideas into useful digital products.
          </p>

          <div className="hero-actions">
            <Link to="/projects" className="primary-button">
              Explore My Projects
            </Link>

            <Link to="/about" className="secondary-button">
              Learn About Me
            </Link>
          </div>
        </div>

        <div className="hero-summary-card">
          <p className="summary-label">Current focus</p>

          <h2>Technology with purpose</h2>

          <div className="summary-item">
            <span>01</span>
            <p>Building React and Firebase applications</p>
          </div>

          <div className="summary-item">
            <span>02</span>
            <p>Studying Information Systems</p>
          </div>

          <div className="summary-item">
            <span>03</span>
            <p>Exploring cloud, cybersecurity, and business systems</p>
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="section-heading">
          <p className="eyebrow">Featured work</p>
          <div className="staff-mark" aria-hidden="true" />
          <h2>Projects based on real needs</h2>
          <p>
            My work combines community impact, organizational needs, music,
            productivity, and modern web development.
          </p>
        </div>

        <div className="featured-grid">
          <div className="featured-card">
            <span>Community platform</span>
            <h3>Forgotten Talents Foundation</h3>
            <p>
              A React and Firebase platform for submitting, reviewing, and
              showcasing talents that may otherwise be overlooked.
            </p>
          </div>

          <div className="featured-card">
            <span>Organization website</span>
            <h3>ASEVIF North America</h3>
            <p>
              A responsive organizational website for sharing leadership,
              events, announcements, and chapter information.
            </p>
          </div>

          <div className="featured-card">
            <span>Music application</span>
            <h3>Song Vault</h3>
            <p>
              A digital workspace designed to help musicians organize songs,
              lyrics, chords, and rehearsal materials.
            </p>
          </div>

          <div className="featured-card">
            <span>Productivity application</span>
            <h3>Internship Tracker</h3>
            <p>
             A Java console application built as a team OOP project to help students explore internship pathways.
            </p>
          </div>
        </div>

        <Link to="/projects" className="text-link">
          View all projects →
        </Link>
      </section>

      <section className="home-section skills-preview section-on-ink">
        <div className="section-heading">
          <p className="eyebrow">Technical foundation</p>
          <div className="staff-mark" aria-hidden="true" />
          <h2>Skills I use and continue to develop</h2>
        </div>

        <div className="skill-groups">
          <div>
            <h3>Frontend</h3>
            <p>React, JavaScript, HTML, CSS</p>
          </div>

          <div>
            <h3>Backend and Data</h3>
            <p>Node.js, Express, Firebase, Firestore, SQL</p>
          </div>

          <div>
            <h3>Tools</h3>
            <p>Git, GitHub, VS Code, Firebase Hosting</p>
          </div>

          <div>
            <h3>Currently Learning</h3>
            <p>Azure, Power BI, Python, cloud technology</p>
          </div>
        </div>
      </section>
    </>
  );
}
