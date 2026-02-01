import { useEffect, useMemo, useState } from 'react'
import ProjectForm from './components/ProjectForm'
import ProjectList from './components/ProjectList'
import SearchBar from './components/SearchBar'
import './App.css'

const API_URL = 'http://localhost:5000/projects'

export default function App() {
  const [projects, setProjects] = useState([])
  const [query, setQuery] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let isMounted = true

    const fetchProjects = async () => {
      try {
        setIsLoading(true)
        const response = await fetch(API_URL)
        if (!response.ok) {
          throw new Error('Unable to load projects.')
        }
        const data = await response.json()
        if (isMounted) {
          setProjects(data)
          setError('')
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Something went wrong.')
        }
      } finally {
        if (isMounted) {
          setIsLoading(false)
        }
      }
    }

    fetchProjects()

    return () => {
      isMounted = false
    }
  }, [])

  const visibleProjects = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    if (!normalized) return projects

    return projects.filter((project) => {
      const titleMatch = project.title.toLowerCase().includes(normalized)
      const descriptionMatch = project.description.toLowerCase().includes(normalized)
      return titleMatch || descriptionMatch
    })
  }, [projects, query])

  const handleAddProject = async (project) => {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(project),
      })
      if (!response.ok) {
        throw new Error('Unable to save project.')
      }
      const created = await response.json()
      setProjects((prev) => [created, ...prev])
    } catch (err) {
      setError(err.message || 'Something went wrong.')
    }
  }

  const handleDeleteProject = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' })
      if (!response.ok) {
        throw new Error('Unable to delete project.')
      }
      setProjects((prev) => prev.filter((project) => project.id !== id))
    } catch (err) {
      setError(err.message || 'Something went wrong.')
    }
  }

  const handleUpdateProject = async (updatedProject) => {
    try {
      const response = await fetch(`${API_URL}/${updatedProject.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: updatedProject.title,
          description: updatedProject.description,
        }),
      })
      if (!response.ok) {
        throw new Error('Unable to update project.')
      }
      const saved = await response.json()
      setProjects((prev) =>
        prev.map((project) => (project.id === saved.id ? saved : project))
      )
    } catch (err) {
      setError(err.message || 'Something went wrong.')
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Personal Project Showcase App</h1>
        <p>Showcase your projects and keep your portfolio updated.</p>
      </header>

      <main className="container">
        <section className="card">
          <h2>Add Project</h2>
          <ProjectForm onAddProject={handleAddProject} />
        </section>

        <section className="card">
          <SearchBar value={query} onChange={setQuery} />
          {error ? <p className="error-state">{error}</p> : null}
          {isLoading ? (
            <p className="empty-state">Loading projects...</p>
          ) : (
            <ProjectList
              projects={visibleProjects}
              onDelete={handleDeleteProject}
              onUpdate={handleUpdateProject}
            />
          )}
        </section>
      </main>
    </div>
  )
}
