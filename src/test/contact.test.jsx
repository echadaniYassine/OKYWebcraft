import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { sendContact, validateContact } from '../lib/contact'
import { renderApp } from './renderApp'

describe('validateContact', () => {
  it('flags every missing or invalid field', () => {
    expect(validateContact({ name: ' ', email: 'nope', message: 'short' })).toEqual({
      name: 'contact.errors.name',
      email: 'contact.errors.email',
      message: 'contact.errors.message',
    })
  })

  it('accepts a complete message', () => {
    expect(validateContact({ name: 'Sara', email: 'sara@example.ma', message: 'I need a new website.' })).toEqual({})
  })
})

describe('sendContact', () => {
  it('reports the form as not configured without a Formspree id', async () => {
    const fetcher = vi.fn()
    expect(await sendContact({}, fetcher)).toBe('notConfigured')
    expect(fetcher).not.toHaveBeenCalled()
  })
})

describe('contact form', () => {
  it('shows errors and marks fields invalid when sent empty', async () => {
    renderApp()
    await userEvent.setup().click(screen.getByRole('button', { name: 'Send message' }))
    expect(screen.getByText('Please enter your name.')).toBeInTheDocument()
    expect(screen.getByText('Please enter a valid email address.')).toBeInTheDocument()
    expect(screen.getByLabelText('Your name')).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByLabelText('Your name')).toHaveFocus()
  })

  it('tells the visitor to use WhatsApp when the form is not connected', async () => {
    renderApp()
    const user = userEvent.setup()
    await user.type(screen.getByLabelText('Your name'), 'Sara')
    await user.type(screen.getByLabelText('Email'), 'sara@example.ma')
    await user.type(screen.getByLabelText('Message'), 'I need a new website for my shop.')
    await user.click(screen.getByRole('button', { name: 'Send message' }))
    expect(await screen.findByText(/not connected yet/)).toBeInTheDocument()
  })
})
