import { useCallback, useEffect, useState } from 'react'
import { THEME_KEY, applyTheme, getStoredTheme, systemTheme } from '../lib/theme'

export function useTheme() {
  const [stored, setStored] = useState(getStoredTheme)
  const [system, setSystem] = useState(systemTheme)
  const theme = stored ?? system

  useEffect(() => {
    const query = window.matchMedia?.('(prefers-color-scheme: dark)')
    if (!query) return
    const onChange = (e) => setSystem(e.matches ? 'dark' : 'light')
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    applyTheme(theme)
  }, [theme])

  const toggle = useCallback(() => {
    const next = theme === 'dark' ? 'light' : 'dark'
    try {
      localStorage.setItem(THEME_KEY, next)
    } catch {
      /* storage can be blocked; the choice still applies for this visit */
    }
    setStored(next)
  }, [theme])

  return { theme, toggle }
}
