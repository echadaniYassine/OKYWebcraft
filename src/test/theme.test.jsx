import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { renderApp } from './renderApp'

describe('theme toggle', () => {
  it('follows the system (light) by default, then saves the dark choice', async () => {
    renderApp()
    expect(document.documentElement).not.toHaveClass('dark')
    await userEvent.setup().click(screen.getByRole('button', { name: 'Switch to dark theme' }))
    expect(document.documentElement).toHaveClass('dark')
    expect(localStorage.getItem('oky-theme')).toBe('dark')
    expect(screen.getByRole('button', { name: 'Switch to light theme' })).toBeInTheDocument()
  })

  it('uses a saved theme on load', () => {
    localStorage.setItem('oky-theme', 'dark')
    renderApp()
    expect(document.documentElement).toHaveClass('dark')
  })
})
