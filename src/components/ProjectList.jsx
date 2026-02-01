import ProjectCard from './ProjectCard'

export default function ProjectList({ projects, onDelete, onUpdate }) {
  if (projects.length === 0) {
    return <p className="empty-state">No projects match your search.</p>
  }

  return (
    <div className="project-list">
      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          project={project}
          onDelete={onDelete}
          onUpdate={onUpdate}
        />
      ))}
    </div>
  )
}
