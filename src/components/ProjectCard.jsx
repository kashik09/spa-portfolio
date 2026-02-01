import { useState } from 'react'

export default function ProjectCard({ project, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false)
  const [title, setTitle] = useState(project.title)
  const [description, setDescription] = useState(project.description)

  const handleSave = () => {
    onUpdate({
      ...project,
      title: title.trim() || project.title,
      description: description.trim() || project.description,
    })
    setIsEditing(false)
  }

  const handleCancel = () => {
    setTitle(project.title)
    setDescription(project.description)
    setIsEditing(false)
  }

  return (
    <article className="project-card">
      <img
        className="project-thumb"
        src="/placeholder-thumbnail.svg"
        alt=""
        aria-hidden="true"
      />
      <div className="project-details">
        {isEditing ? (
          <>
            <label className="sr-only" htmlFor={`title-${project.id}`}>
              Edit title
            </label>
            <input
              id={`title-${project.id}`}
              className="project-edit-input"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
            />
            <label className="sr-only" htmlFor={`description-${project.id}`}>
              Edit description
            </label>
            <textarea
              id={`description-${project.id}`}
              className="project-edit-textarea"
              rows={2}
              value={description}
              onChange={(event) => setDescription(event.target.value)}
            />
          </>
        ) : (
          <>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
          </>
        )}
        <div className="project-actions">
          {isEditing ? (
            <>
              <button type="button" className="btn-secondary" onClick={handleCancel}>
                Cancel
              </button>
              <button type="button" onClick={handleSave}>
                Save
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setIsEditing(true)}
              >
                Edit
              </button>
              <button type="button" className="btn-danger" onClick={() => onDelete(project.id)}>
                Delete
              </button>
            </>
          )}
        </div>
      </div>
    </article>
  )
}
