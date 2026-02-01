import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../App'

describe('Personal Project Showcase App', () => {
  test('renders initial projects', () => {
    render(<App />)
    expect(screen.getByText('Project 1')).toBeInTheDocument()
    expect(screen.getByText('Project 2')).toBeInTheDocument()
    expect(screen.getByText('Project 3')).toBeInTheDocument()
  })

  test('adds a new project', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.type(screen.getByLabelText('Title'), 'New Portfolio Site')
    await user.type(
      screen.getByLabelText('Description'),
      'A sleek redesign for a creative agency.'
    )
    await user.click(screen.getByRole('button', { name: 'Add' }))

    expect(screen.getByText('New Portfolio Site')).toBeInTheDocument()
    expect(
      screen.getByText('A sleek redesign for a creative agency.')
    ).toBeInTheDocument()
  })

  test('filters projects by search query', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.type(screen.getByLabelText('Search Projects'), 'Project 2')

    expect(screen.getByText('Project 2')).toBeInTheDocument()
    expect(screen.queryByText('Project 1')).not.toBeInTheDocument()
    expect(screen.queryByText('Project 3')).not.toBeInTheDocument()
  })
})
