import { memo, useState, useCallback } from 'react'

function ProjectCard({ project, onDelete, onUpdate, isDeleting, isUpdating }) {
  const [isEditing, setIsEditing] = useState(false)
  const [title, setTitle] = useState(project.title)
  const [description, setDescription] = useState(project.description)

  const handleSave = useCallback(() => {
    onUpdate({
      ...project,
      title: title.trim() || project.title,
      description: description.trim() || project.description,
    })
    setIsEditing(false)
  }, [onUpdate, project, title, description])

  const handleCancel = useCallback(() => {
    setTitle(project.title)
    setDescription(project.description)
    setIsEditing(false)
  }, [project.title, project.description])

  const handleEdit = useCallback(() => {
    setIsEditing(true)
  }, [])

  const handleDelete = useCallback(() => {
    onDelete(project.id)
  }, [onDelete, project.id])

  const handleTitleChange = useCallback((event) => {
    setTitle(event.target.value)
  }, [])

  const handleDescriptionChange = useCallback((event) => {
    setDescription(event.target.value)
  }, [])

  return (
    <article className={`project-card ${isDeleting ? 'project-card-deleting' : ''}`}>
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
              onChange={handleTitleChange}
            />
            <label className="sr-only" htmlFor={`description-${project.id}`}>
              Edit description
            </label>
            <textarea
              id={`description-${project.id}`}
              className="project-edit-textarea"
              rows={2}
              value={description}
              onChange={handleDescriptionChange}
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
              <button
                type="button"
                className="btn-secondary"
                onClick={handleCancel}
                disabled={isUpdating}
              >
                Cancel
              </button>
              <button type="button" onClick={handleSave} disabled={isUpdating}>
                {isUpdating ? (
                  <>
                    <span className="spinner spinner-small" aria-hidden="true"></span>
                    Saving...
                  </>
                ) : (
                  'Save'
                )}
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                className="btn-secondary"
                onClick={handleEdit}
                disabled={isDeleting}
              >
                Edit
              </button>
              <button
                type="button"
                className="btn-danger"
                onClick={handleDelete}
                disabled={isDeleting}
              >
                {isDeleting ? (
                  <>
                    <span className="spinner spinner-small" aria-hidden="true"></span>
                    Deleting...
                  </>
                ) : (
                  'Delete'
                )}
              </button>
            </>
          )}
        </div>
      </div>
    </article>
  )
}

export default memo(ProjectCard)
