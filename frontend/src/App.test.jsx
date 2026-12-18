import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, afterEach, describe, it, expect, vi } from 'vitest'
import App from './App'

// Helper: build a fetch mock that returns a given JSON body
function mockFetch(body, ok = true) {
  return vi.fn().mockResolvedValue({
    ok,
    json: async () => body,
  })
}

describe('App', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('renders tasks fetched from the API', async () => {
    global.fetch = mockFetch([
      { id: 1, title: 'Write README', description: 'Document the API', status: 'TODO' },
      { id: 2, title: 'Add tests', description: 'Vitest + RTL', status: 'DONE' },
    ])

    render(<App />)

    // Wait for the fetch to resolve and tasks to appear
    expect(await screen.findByText('Write README')).toBeInTheDocument()
    expect(screen.getByText('Add tests')).toBeInTheDocument()
    expect(screen.getByText('Document the API')).toBeInTheDocument()
  })

  it('shows the empty state when the API returns no tasks', async () => {
    global.fetch = mockFetch([])

    render(<App />)

    expect(await screen.findByText(/no tasks yet/i)).toBeInTheDocument()
  })

  it('submits a new task via POST when the form is filled', async () => {
    const user = userEvent.setup()
    const fetchMock = vi.fn()
      // 1st call: initial GET -> empty list
      .mockResolvedValueOnce({ ok: true, json: async () => [] })
      // 2nd call: POST -> created task
      .mockResolvedValueOnce({ ok: true, json: async () => ({ id: 1, title: 'New task' }) })
      // 3rd call: refetch GET -> list with new task
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [{ id: 1, title: 'New task', description: '', status: 'TODO' }],
      })
    global.fetch = fetchMock

    render(<App />)
    await screen.findByText(/no tasks yet/i)

    await user.type(screen.getByPlaceholderText(/task title/i), 'New task')
    await user.type(screen.getByPlaceholderText(/description/i), 'Some details')
    await user.click(screen.getByRole('button', { name: /add task/i }))

    await waitFor(() => {
      // The POST call is the 2nd fetch
      const postCall = fetchMock.mock.calls[1]
      expect(postCall[0]).toBe('http://localhost:8080/api/tasks')
      expect(postCall[1].method).toBe('POST')
      expect(JSON.parse(postCall[1].body)).toEqual({
        title: 'New task',
        description: 'Some details',
      })
    })

    // After refetch, the new task appears
    expect(await screen.findByText('New task')).toBeInTheDocument()
  })
})