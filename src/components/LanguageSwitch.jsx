import { useTranslation } from 'react-i18next'
import { LANGUAGES } from '../i18n'

export default function LanguageSwitch({ className = '' }) {
  const { t, i18n } = useTranslation()
  return (
    <div role="group" aria-label={t('nav.language')} className={`flex rounded-xl border border-line p-1 ${className}`}>
      {LANGUAGES.map((lang) => {
        const current = i18n.resolvedLanguage === lang.code
        return (
          <button
            key={lang.code}
            type="button"
            lang={lang.code}
            aria-label={`${lang.label} · ${lang.name}`}
            aria-pressed={current}
            onClick={() => i18n.changeLanguage(lang.code)}
            className={`min-h-9 min-w-9 rounded-lg px-2.5 text-sm font-semibold transition-colors ${
              current ? 'bg-fg text-bg' : 'text-fg hover:bg-surface'
            }`}
          >
            {lang.label}
          </button>
        )
      })}
    </div>
  )
}
