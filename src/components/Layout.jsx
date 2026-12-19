import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import { useTranslation } from 'react-i18next'
import { Analytics } from '@vercel/analytics/react'
import { useTheme } from '../hooks/useTheme'
import Header from './Header'
import Footer from './Footer'

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])
  return null
}

export default function Layout() {
  const { t } = useTranslation()
  const { theme, toggle } = useTheme()
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-xl bg-fg px-4 py-3 font-semibold text-bg focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
      >
        {t('nav.skip')}
      </a>
      <ScrollManager />
      <Header theme={theme} onToggleTheme={toggle} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <Footer />
      <Analytics />
    </>
  )
}
