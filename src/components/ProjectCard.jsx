export default function ProjectCard({ project, compact = false }) {
  return (
    <article className={`project-card ${compact ? 'compact' : ''}`}>
      <div className={`project-visual visual-${project.theme}`} aria-hidden="true">
        <span className="visual-index">{project.number} / SELECTED WORK</span>
        <div className="visual-symbol">
          {project.id === 'smartstore' ? <><span className="symbol-window" /><span className="symbol-bars" /></> : project.id === 'imdb' ? <><span className="symbol-circle" /><span className="symbol-wave" /></> : <><span className="symbol-node node-one" /><span className="symbol-node node-two" /><span className="symbol-node node-three" /><span className="symbol-edge" /></>}
        </div>
        <span className="visual-type">{project.eyebrow}</span>
      </div>
      <div className="project-body">
        <div className="project-heading"><h3>{project.title}</h3><span className="project-status">{project.status}</span></div>
        <p>{project.description}</p>
        <div className="tag-list">{project.technologies.map(tag => <span key={tag} className="tag">{tag}</span>)}</div>
        {project.url ? <a className="inline-link" href={project.url} target="_blank" rel="noreferrer">View GitHub repository <span aria-hidden="true">↗</span></a> : <span className="muted-link">Repository link not publicly available</span>}
      </div>
    </article>
  );
}
