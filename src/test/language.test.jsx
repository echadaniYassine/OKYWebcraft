import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { renderApp } from './renderApp'

describe('language switch', () => {
  it('switches to Arabic and sets lang and dir on <html>', async () => {
    renderApp()
    const user = userEvent.setup()
    await user.click(screen.getAllByRole('button', { name: 'العربية' })[0])
    expect(document.documentElement.lang).toBe('ar')
    expect(document.documentElement.dir).toBe('rtl')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('نصنع حضورك الرقمي')
    expect(localStorage.getItem('oky-lang')).toBe('ar')
  })

  it('switches to French with left to right direction', async () => {
    renderApp()
    await userEvent.setup().click(screen.getAllByRole('button', { name: 'Français' })[0])
    expect(document.documentElement.lang).toBe('fr')
    expect(document.documentElement.dir).toBe('ltr')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('pièce par pièce')
  })
})
