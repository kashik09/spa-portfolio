import { useMemo, useState } from 'react'
import ProjectForm from './components/ProjectForm'
import ProjectList from './components/ProjectList'
import SearchBar from './components/SearchBar'
import './App.css'

const initialProjects = [
  {
    id: 'project-1',
    title: 'Project 1',
    description: 'Description of the project',
  },
  {
    id: 'project-2',
    title: 'Project 2',
    description: 'Description of the project',
  },
  {
    id: 'project-3',
    title: 'Project 3',
    description: 'Description of the project',
  },
]

const createId = () => `project-${Date.now()}-${Math.floor(Math.random() * 10000)}`

export default function App() {
  const [projects, setProjects] = useState(initialProjects)
  const [query, setQuery] = useState('')

  const visibleProjects = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    if (!normalized) return projects

    return projects.filter((project) => {
      const titleMatch = project.title.toLowerCase().includes(normalized)
      const descriptionMatch = project.description.toLowerCase().includes(normalized)
      return titleMatch || descriptionMatch
    })
  }, [projects, query])

  const handleAddProject = (project) => {
    setProjects((prev) => [{ ...project, id: createId() }, ...prev])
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
          <ProjectList projects={visibleProjects} />
        </section>
      </main>
    </div>
  )
}
