import { useState } from 'react'

export default function ProjectForm({ onAddProject }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

  const canSubmit = title.trim().length > 0 && description.trim().length > 0

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!canSubmit) return

    onAddProject({
      title: title.trim(),
      description: description.trim(),
    })

    setTitle('')
    setDescription('')
  }

  return (
    <form className="project-form" onSubmit={handleSubmit}>
      <label htmlFor="project-title">Title</label>
      <input
        id="project-title"
        name="title"
        type="text"
        placeholder="Project title"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />

      <label htmlFor="project-description">Description</label>
      <textarea
        id="project-description"
        name="description"
        rows={3}
        placeholder="Describe your project"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
      />

      <button type="submit" disabled={!canSubmit}>
        Add
      </button>
    </form>
  )
}
