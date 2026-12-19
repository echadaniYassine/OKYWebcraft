import { useTranslation } from 'react-i18next'
import { usePageMeta } from '../hooks/usePageMeta'
import Hero from '../sections/Hero'
import Services from '../sections/Services'
import Work from '../sections/Work'
import Process from '../sections/Process'
import About from '../sections/About'
import Contact from '../sections/Contact'

export default function Home() {
  const { t } = useTranslation()
  usePageMeta(t('meta.title'), t('meta.description'))
  return (
    <>
      <Hero />
      <Services />
      <Work />
      <Process />
      <About />
      <Contact />
    </>
  )
}
