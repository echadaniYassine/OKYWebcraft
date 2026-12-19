import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from '../locales/en.json'
import fr from '../locales/fr.json'
import ar from '../locales/ar.json'

export const LANGUAGES = [
  { code: 'en', label: 'EN', name: 'English', dir: 'ltr' },
  { code: 'fr', label: 'FR', name: 'Français', dir: 'ltr' },
  { code: 'ar', label: 'ع', name: 'العربية', dir: 'rtl' },
]
export const LANG_KEY = 'oky-lang'

export function detectLanguage() {
  try {
    const saved = localStorage.getItem(LANG_KEY)
    if (LANGUAGES.some((l) => l.code === saved)) return saved
  } catch {
    /* ignore blocked storage */
  }
  const browser = (navigator.language || 'en').slice(0, 2)
  return LANGUAGES.some((l) => l.code === browser) ? browser : 'en'
}

export function applyLanguage(code) {
  const lang = LANGUAGES.find((l) => l.code === code) ?? LANGUAGES[0]
  document.documentElement.lang = lang.code
  document.documentElement.dir = lang.dir
}

i18n.on('languageChanged', (code) => {
  applyLanguage(code)
  try {
    localStorage.setItem(LANG_KEY, code)
  } catch {
    /* ignore blocked storage */
  }
})

i18n.use(initReactI18next).init({
  resources: { en: { translation: en }, fr: { translation: fr }, ar: { translation: ar } },
  lng: detectLanguage(),
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
  returnObjects: true,
})

applyLanguage(i18n.language)

export default i18n
