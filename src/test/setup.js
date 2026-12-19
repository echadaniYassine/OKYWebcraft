import '@testing-library/jest-dom/vitest'
import { afterEach, beforeEach, vi } from 'vitest'
import { cleanup } from '@testing-library/react'
import i18n from '../i18n'

beforeEach(async () => {
  localStorage.clear()
  document.documentElement.className = ''
  await i18n.changeLanguage('en')
})

afterEach(() => cleanup())

if (!window.matchMedia) {
  window.matchMedia = (query) => ({
    matches: false,
    media: query,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  })
}
window.scrollTo = vi.fn()
Element.prototype.scrollIntoView = vi.fn()
HTMLDialogElement.prototype.showModal = vi.fn(function () {
  this.open = true
})
HTMLDialogElement.prototype.close = vi.fn(function () {
  this.open = false
  this.dispatchEvent(new Event('close'))
})
globalThis.ResizeObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
}
