import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { usePageMeta } from '../hooks/usePageMeta'

export default function NotFound() {
  const { t } = useTranslation()
  usePageMeta(`404 · OKY WebCraft`)
  return (
    <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 px-5 py-28 md:px-8">
      <p className="font-display text-7xl font-extrabold text-accent-text">404</p>
      <h1 className="font-display text-4xl font-bold">{t('notFound.title')}</h1>
      <Link to="/" className="rounded-xl bg-fg px-6 py-3.5 font-semibold text-bg">
        {t('notFound.back')}
      </Link>
    </div>
  )
}
