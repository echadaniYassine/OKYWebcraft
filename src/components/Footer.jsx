import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { SOCIAL } from '../data/site'
import { FacebookIcon, InstagramIcon, LinkedInIcon, StarMark } from './icons'

const ICONS = { instagram: InstagramIcon, facebook: FacebookIcon, linkedin: LinkedInIcon }

export default function Footer() {
  const { t } = useTranslation()
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-5 py-8 text-sm text-muted md:px-8">
        <div className="flex items-center gap-3">
          <StarMark size={26} front="var(--fg)" dot="var(--color-saffron)" />
          <p>{t('footer.rights', { year: new Date().getFullYear() })}</p>
        </div>
        <nav aria-label={t('footer.legal')}>
          <ul className="flex flex-wrap gap-5">
            <li>
              <Link to="/privacy-policy" className="underline-offset-4 hover:text-fg hover:underline">
                {t('footer.privacy')}
              </Link>
            </li>
            <li>
              <Link to="/terms-of-service" className="underline-offset-4 hover:text-fg hover:underline">
                {t('footer.terms')}
              </Link>
            </li>
          </ul>
        </nav>
        <ul aria-label={t('footer.social')} className="flex gap-2">
          {SOCIAL.map(({ id, label, href }) => {
            const Icon = ICONS[id]
            return (
              <li key={id}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex size-11 items-center justify-center rounded-xl border border-line text-fg transition-colors hover:bg-surface"
                >
                  <Icon />
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </footer>
  )
}
