import { memo } from 'react'
import ProjectCard from './ProjectCard'

function ProjectList({ projects, onDelete, onUpdate, operationLoading }) {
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
          isDeleting={operationLoading === `delete-${project.id}`}
          isUpdating={operationLoading === `update-${project.id}`}
        />
      ))}
    </div>
  )
}

export default memo(ProjectList)
