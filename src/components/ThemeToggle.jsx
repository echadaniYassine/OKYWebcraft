import { useTranslation } from 'react-i18next'
import { MoonIcon, SunIcon } from './icons'

export default function ThemeToggle({ theme, onToggle }) {
  const { t } = useTranslation()
  const dark = theme === 'dark'
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={dark ? t('nav.toLight') : t('nav.toDark')}
      className="flex size-11 items-center justify-center rounded-xl border border-line text-fg transition-colors hover:bg-surface"
    >
      {dark ? <SunIcon /> : <MoonIcon />}
    </button>
  )
}
