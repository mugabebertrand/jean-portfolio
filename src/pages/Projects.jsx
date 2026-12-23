import ProjectCard from "../components/ProjectCard";

const projects = [
  {
    title: "Forgotten Talents Foundation",
    description:
      "A nonprofit-inspired React and Firebase application that allows talent submissions, administrative review, approval, publishing, and public presentation.",
    technologies: ["React", "Firebase", "Firestore", "CSS"],
    status: "Featured project",
    liveUrl: "https://forgotten-talents-foundation.web.app",
    githubUrl: "https://github.com/mugabebertrand/forgotten-talents-foundation",
  },
  {
    title: "ASEVIF North America",
    description:
      "An organizational website created for ASEVIF Canada–USA to present its mission, leadership, events, announcements, and chapter activities.",
    technologies: ["React", "Firebase Hosting", "JavaScript", "CSS"],
    status: "Live organization project",
    liveUrl: "https://asevif-canada-usa.web.app",
    githubUrl: "https://github.com/mugabebertrand/asevif-canada-usa",
  },
  {
    title: "Song Vault",
    description:
      "A full-stack app where musicians save songs with their key, chords, lyrics, and YouTube references, build rehearsal playlists, and mark favorites. Each user's library is private, protected by JWT authentication.",
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    status: "Live full-stack project",
    liveUrl: "https://jean-song-vault.web.app",
    githubUrl: "https://github.com/mugabebertrand/my-song-vault",
  },
  {
    title: "Internship Tracker",
    description:
      "A Java console application built as a team project for an Object-Oriented Programming course, helping students explore internship pathways through a menu-driven interface.",
    technologies: ["Java", "OOP"],
    status: "Team academic project",
    liveUrl: null,
    githubUrl: "https://github.com/mugabebertrand/internship-tracker",
  },
];

export default function Projects() {
  return (
    <section className="page-container">
      <div className="page-header">
        <p className="eyebrow">Selected work</p>
        <div className="staff-mark" aria-hidden="true" />

        <h1>Projects that demonstrate practical problem-solving.</h1>

        <p>
          These projects reflect my interests in community support,
          organizational systems, music, productivity, and modern application
          development.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </section>
  );
}