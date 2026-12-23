export default function ProjectCard({
  title,
  description,
  technologies,
  status,
  liveUrl,
  githubUrl,
}) {
  return (
    <article className="project-card">
      <div className="project-card-top">
        <span className="project-status">{status}</span>
      </div>

      <h2>{title}</h2>

      <p>{description}</p>

      <div className="technology-list">
        {technologies.map((technology) => (
          <span key={technology}>{technology}</span>
        ))}
      </div>

      <div className="project-actions">
                   {liveUrl && (
            <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="project-button primary-project-button">
              View Project
            </a>
          )}

        {githubUrl ? (
          <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="project-button secondary-project-button">
            GitHub
          </a>
        ) : (
          <span className="project-button secondary-project-button is-disabled">
            GitHub
          </span>
        )}
      </div>
    </article>
  );
}