export default function About() {
  return (
    <section className="page-container">
      <div className="page-header">
        <p className="eyebrow">About me</p>
        <div className="staff-mark" aria-hidden="true" />

        <h1>My journey combines music, technology, and problem-solving.</h1>

        <p>
          I am an Information Systems student with a background in music and
          full-stack web development. My experiences have taught me how to
          communicate, collaborate, think creatively, and build technology
          around practical needs.
        </p>
      </div>

      <div className="about-grid">
        <div className="about-story">
          <h2>My story</h2>

          <p>
            Before moving further into technology, I earned an Associate Degree
            in Music. Music strengthened my discipline, creativity, attention
            to detail, and ability to work with others.
          </p>

          <p>
            I later completed software development training and began building
            applications with JavaScript, React, Node.js, databases, and
            Firebase. I am now pursuing a Bachelor of Science in Information
            Systems.
          </p>

          <p>
            My goal is to build a successful technology career where I can
            contribute to software, business systems, cloud technology, and
            digital solutions that create meaningful value.
          </p>
        </div>

        <aside className="about-details">
          <div>
            <span>Education</span>
            <h3>B.S. Information Systems</h3>
            <p>Currently pursuing</p>
          </div>

          <div>
            <span>Background</span>
            <h3>Associate Degree in Music</h3>
            <p>Creative and collaborative foundation</p>
          </div>

          <div>
            <span>Development</span>
            <h3>Full-Stack Training</h3>
            <p>React, JavaScript, Node.js, SQL, and web development</p>
          </div>

          <div>
            <span>Career interests</span>
            <h3>Technology and Business Systems</h3>
            <p>Web development, cloud, cybersecurity, and information systems</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
