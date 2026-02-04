import { useCallback, useEffect, useMemo, useState } from 'react'

const API_URL = 'http://localhost:5000/projects'

/**
 * Custom hook for managing projects state with optimized CRUD operations.
 * Provides reusable project management logic with proper memoization.
 */
export default function useProjects() {
  const [projects, setProjects] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [operationLoading, setOperationLoading] = useState(null)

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

  const addProject = useCallback(async (project) => {
    try {
      setOperationLoading('add')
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
      setError('')
      return created
    } catch (err) {
      setError(err.message || 'Something went wrong.')
      return null
    } finally {
      setOperationLoading(null)
    }
  }, [])

  const deleteProject = useCallback(async (id) => {
    try {
      setOperationLoading(`delete-${id}`)
      const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' })
      if (!response.ok) {
        throw new Error('Unable to delete project.')
      }
      setProjects((prev) => prev.filter((project) => project.id !== id))
      setError('')
      return true
    } catch (err) {
      setError(err.message || 'Something went wrong.')
      return false
    } finally {
      setOperationLoading(null)
    }
  }, [])

  const updateProject = useCallback(async (updatedProject) => {
    try {
      setOperationLoading(`update-${updatedProject.id}`)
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
      setError('')
      return saved
    } catch (err) {
      setError(err.message || 'Something went wrong.')
      return null
    } finally {
      setOperationLoading(null)
    }
  }, [])

  const clearError = useCallback(() => {
    setError('')
  }, [])

  const filterProjects = useCallback((projectList, query) => {
    const normalized = query.trim().toLowerCase()
    if (!normalized) return projectList

    return projectList.filter((project) => {
      const titleMatch = project.title.toLowerCase().includes(normalized)
      const descriptionMatch = project.description.toLowerCase().includes(normalized)
      return titleMatch || descriptionMatch
    })
  }, [])

  return useMemo(
    () => ({
      projects,
      isLoading,
      error,
      operationLoading,
      addProject,
      deleteProject,
      updateProject,
      clearError,
      filterProjects,
    }),
    [
      projects,
      isLoading,
      error,
      operationLoading,
      addProject,
      deleteProject,
      updateProject,
      clearError,
      filterProjects,
    ]
  )
}
