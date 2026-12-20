import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'
import '@testing-library/jest-dom/vitest'
import App from './App'

afterEach(() => {
  cleanup()
})

describe('React Application', () => {
  it('displays the application heading', () => {
    render(<App />)
    expect(screen.getByText('DevOps Assignment')).toBeInTheDocument()
  })

  it('displays the running status', () => {
    render(<App />)
    expect(screen.getByText('Application Status: Running')).toBeInTheDocument()
  })
})
