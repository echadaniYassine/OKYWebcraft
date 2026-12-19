import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { useReveal } from '../hooks/useReveal'
import { usePageMeta } from '../hooks/usePageMeta'
import Hero from '../sections/Hero'
import Services from '../sections/Services'
import Marquee from '../components/Marquee'
import Work from '../sections/Work'
import Process from '../sections/Process'
import About from '../sections/About'
import Contact from '../sections/Contact'

export default function Home() {
  const { t, i18n } = useTranslation()
  const scope = useRef(null)
  useReveal(scope, i18n.resolvedLanguage)
  usePageMeta(t('meta.title'), t('meta.description'))
  return (
    <div ref={scope}>
      <Hero />
      <Marquee />
      <Services />
      <Work />
      <Process />
      <About />
      <Contact />
    </div>
  )
}
