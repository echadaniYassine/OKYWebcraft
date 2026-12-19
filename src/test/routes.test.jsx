import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { renderApp } from './renderApp'

describe('routes', () => {
  it('renders the privacy policy page', async () => {
    renderApp('/privacy-policy')
    expect(await screen.findByRole('heading', { level: 1, name: 'Privacy policy' })).toBeInTheDocument()
    expect(document.title).toBe('Privacy policy · OKY WebCraft')
  })

  it('renders the terms of service page', async () => {
    renderApp('/terms-of-service')
    expect(await screen.findByRole('heading', { level: 1, name: 'Terms of service' })).toBeInTheDocument()
  })

  it('shows a 404 page for unknown paths', async () => {
    renderApp('/services-cloud-hosting')
    expect(await screen.findByText('This page does not exist.')).toBeInTheDocument()
  })

  it('has every home section as a landmark with a heading', () => {
    renderApp()
    for (const name of ['What the studio makes.', 'Pieces from the studio.', 'Five steps, no surprises.', 'One maker, from sketch to launch.', "Let's build your next piece."]) {
      expect(screen.getByRole('region', { name })).toBeInTheDocument()
    }
  })
})

describe('services and work', () => {
  it('opens a service to show what is included', async () => {
    renderApp()
    const user = userEvent.setup()
    const button = screen.getByRole('button', { name: 'Show details for Video and motion' })
    await user.click(button)
    expect(screen.getByRole('button', { name: 'Hide details for Video and motion' })).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText('Social media reels')).toBeVisible()
  })

  it('filters work and labels studio samples', async () => {
    renderApp()
    const user = userEvent.setup()
    await user.click(screen.getByRole('button', { name: 'Video' }))
    expect(screen.getByRole('button', { name: 'Open Café promo reel' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Open SmartPath' })).not.toBeInTheDocument()
    expect(screen.getAllByText('Studio sample').length).toBeGreaterThan(0)
  })
})
