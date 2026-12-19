import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { useTranslation } from 'react-i18next'
import { SECTIONS } from '../data/site'
import { useScrollSpy } from '../hooks/useScrollSpy'
import { CloseIcon, MenuIcon, StarMark } from './icons'
import LanguageSwitch from './LanguageSwitch'
import ThemeToggle from './ThemeToggle'

export default function Header({ theme, onToggleTheme }) {
  const { t } = useTranslation()
  const { pathname } = useLocation()
  const onHome = pathname === '/'
  const active = useScrollSpy(SECTIONS, onHome)
  const [open, setOpen] = useState(false)
  const href = (id) => (onHome ? `#${id}` : `/#${id}`)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-2 px-3 py-3 xs:gap-3 xs:px-4 sm:gap-4 sm:px-5 md:px-8">
        <Link to={onHome ? '#top' : '/'} aria-label={t('nav.home')} className="flex items-center gap-2 xs:gap-2.5" onClick={close}>
          <StarMark size={34} front="var(--fg)" dot="var(--color-saffron)" />
          <span className="font-display text-[14px] font-extrabold whitespace-nowrap uppercase xs:text-lg sm:text-xl">OKY WebCraft</span>
        </Link>

        <nav aria-label={t('nav.sections')} className="mx-auto hidden lg:block">
          <ul className="flex gap-7 text-[15px]">
            {SECTIONS.map((id) => (
              <li key={id}>
                <a
                  href={href(id)}
                  aria-current={active === id ? 'true' : undefined}
                  className={`block border-b-2 py-2.5 transition-colors ${
                    active === id ? 'border-accent' : 'border-transparent hover:border-line'
                  }`}
                >
                  {t(`nav.${id}`)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ms-auto flex items-center gap-2 lg:ms-0">
          <LanguageSwitch className="hidden sm:flex" />
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <a
            href={href('contact')}
            className="hidden rounded-xl bg-fg px-5 py-3 text-[15px] font-semibold text-bg transition-opacity hover:opacity-90 md:inline-block"
          >
            {t('nav.quote')}
          </a>
          <button
            type="button"
            className="flex size-11 items-center justify-center rounded-xl bg-accent text-ink lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t('nav.closeMenu') : t('nav.openMenu')}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      <div id="mobile-menu" hidden={!open} className="border-t border-line bg-bg lg:hidden">
        <nav aria-label={t('nav.sections')} className="mx-auto max-w-7xl px-5 py-4">
          <ul className="flex flex-col">
            {SECTIONS.map((id) => (
              <li key={id}>
                <a
                  href={href(id)}
                  onClick={close}
                  className="font-display block border-b border-line py-3.5 text-2xl font-bold"
                >
                  {t(`nav.${id}`)}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <LanguageSwitch />
            <a href={href('contact')} onClick={close} className="rounded-xl bg-fg px-5 py-3 font-semibold text-bg">
              {t('nav.quote')}
            </a>
          </div>
        </nav>
      </div>
    </header>
  )
}
