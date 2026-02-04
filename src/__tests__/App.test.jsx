import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { act } from 'react'
import App from '../App'

const mockProjects = [
  { id: 1, title: 'Project 1', description: 'Description of the project' },
  { id: 2, title: 'Project 2', description: 'Description of the project' },
  { id: 3, title: 'Project 3', description: 'Description of the project' },
]

const createFetchResponse = (data) =>
  Promise.resolve({
    ok: true,
    json: async () => data,
  })

describe('Personal Project Showcase App', () => {
  beforeEach(() => {
    jest.useFakeTimers()
    global.fetch = jest.fn((url, options = {}) => {
      if (!options.method || options.method === 'GET') {
        return createFetchResponse(mockProjects)
      }

      if (options.method === 'POST') {
        const body = JSON.parse(options.body)
        return createFetchResponse({ id: 4, ...body })
      }

      if (options.method === 'PATCH') {
        const body = JSON.parse(options.body)
        return createFetchResponse({ id: 2, ...body })
      }

      return createFetchResponse({})
    })
  })

  afterEach(() => {
    jest.resetAllMocks()
    jest.useRealTimers()
  })

  test('renders initial projects', async () => {
    render(<App />)
    expect(await screen.findByText('Project 1')).toBeInTheDocument()
    expect(screen.getByText('Project 2')).toBeInTheDocument()
    expect(screen.getByText('Project 3')).toBeInTheDocument()
  })

  test('adds a new project', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })
    render(<App />)

    await screen.findByText('Project 1')

    await user.type(screen.getByLabelText('Title'), 'New Portfolio Site')
    await user.type(
      screen.getByLabelText('Description'),
      'A sleek redesign for a creative agency.'
    )
    await user.click(screen.getByRole('button', { name: 'Add' }))

    expect(await screen.findByText('New Portfolio Site')).toBeInTheDocument()
    expect(
      screen.getByText('A sleek redesign for a creative agency.')
    ).toBeInTheDocument()
  })

  test('filters projects by search query', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })
    render(<App />)

    await screen.findByText('Project 1')

    await user.type(screen.getByLabelText('Search Projects'), 'Project 2')

    // Wait for debounce (300ms)
    act(() => {
      jest.advanceTimersByTime(300)
    })

    await waitFor(() => {
      expect(screen.getByText('Project 2')).toBeInTheDocument()
      expect(screen.queryByText('Project 1')).not.toBeInTheDocument()
      expect(screen.queryByText('Project 3')).not.toBeInTheDocument()
    })
  })
})
