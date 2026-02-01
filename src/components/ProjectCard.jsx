export default function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <img
        className="project-thumb"
        src="/placeholder-thumbnail.svg"
        alt=""
        aria-hidden="true"
      />
      <div className="project-details">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
      </div>
    </article>
  )
}
