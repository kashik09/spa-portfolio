import { memo, useState, useCallback } from 'react'

function ProjectForm({ onAddProject, isSubmitting }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

  const canSubmit = title.trim().length > 0 && description.trim().length > 0 && !isSubmitting

  const handleSubmit = useCallback(
    (event) => {
      event.preventDefault()
      if (!canSubmit) return

      onAddProject({
        title: title.trim(),
        description: description.trim(),
      })

      setTitle('')
      setDescription('')
    },
    [canSubmit, onAddProject, title, description]
  )

  const handleTitleChange = useCallback((event) => {
    setTitle(event.target.value)
  }, [])

  const handleDescriptionChange = useCallback((event) => {
    setDescription(event.target.value)
  }, [])

  return (
    <form className="project-form" onSubmit={handleSubmit}>
      <label htmlFor="project-title">Title</label>
      <input
        id="project-title"
        name="title"
        type="text"
        placeholder="Project title"
        value={title}
        onChange={handleTitleChange}
      />

      <label htmlFor="project-description">Description</label>
      <textarea
        id="project-description"
        name="description"
        rows={3}
        placeholder="Describe your project"
        value={description}
        onChange={handleDescriptionChange}
      />

      <button type="submit" disabled={!canSubmit}>
        {isSubmitting ? (
          <>
            <span className="spinner spinner-small" aria-hidden="true"></span>
            Adding...
          </>
        ) : (
          'Add'
        )}
      </button>
    </form>
  )
}

export default memo(ProjectForm)
