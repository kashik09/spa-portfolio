import { useMemo, useState, useCallback } from 'react'
import { useProjects, useDebounce } from './hooks'
import ProjectForm from './components/ProjectForm'
import ProjectList from './components/ProjectList'
import SearchBar from './components/SearchBar'
import './App.css'

export default function App() {
  const [query, setQuery] = useState('')
  const debouncedQuery = useDebounce(query, 300)

  const {
    projects,
    isLoading,
    error,
    operationLoading,
    addProject,
    deleteProject,
    updateProject,
    filterProjects,
  } = useProjects()

  const visibleProjects = useMemo(
    () => filterProjects(projects, debouncedQuery),
    [projects, debouncedQuery, filterProjects]
  )

  const handleQueryChange = useCallback((value) => {
    setQuery(value)
  }, [])

  return (
    <div className="app">
      <header className="app-header">
        <h1>Personal Project Showcase App</h1>
        <p>Showcase your projects and keep your portfolio updated.</p>
      </header>

      <main className="container">
        <section className="card">
          <h2>Add Project</h2>
          <ProjectForm
            onAddProject={addProject}
            isSubmitting={operationLoading === 'add'}
          />
        </section>

        <section className="card">
          <SearchBar value={query} onChange={handleQueryChange} />
          {error ? <p className="error-state">{error}</p> : null}
          {isLoading ? (
            <div className="loading-state">
              <span className="spinner spinner-large" aria-hidden="true"></span>
              <p>Loading projects...</p>
            </div>
          ) : (
            <ProjectList
              projects={visibleProjects}
              onDelete={deleteProject}
              onUpdate={updateProject}
              operationLoading={operationLoading}
            />
          )}
        </section>
      </main>
    </div>
  )
}
