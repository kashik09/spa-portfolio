export default function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-icon" aria-hidden="true">
        <span>×</span>
      </div>
      <div className="project-details">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
      </div>
    </article>
  )
}
