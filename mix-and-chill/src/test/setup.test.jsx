import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

describe('Vitest setup', () => {
  it('renders React in jsdom with jest-dom matchers', () => {
    render(<button type="button">Test environment ready</button>)

    expect(
      screen.getByRole('button', { name: 'Test environment ready' }),
    ).toBeInTheDocument()
  })

  it('cleans up the rendered DOM after each test', () => {
    expect(document.body).toBeEmptyDOMElement()
  })
})
