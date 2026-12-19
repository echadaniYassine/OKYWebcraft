import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { CONTACT, whatsappLink } from '../data/site'
import { sendContact, validateContact } from '../lib/contact'
import { AlertIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from '../components/icons'

const SERVICES = ['web', 'design', 'video', 'care', 'other']
const EMPTY = { name: '', email: '', service: 'web', message: '', _gotcha: '' }

function Field({ id, label, error, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="flex items-center gap-1.5 text-sm font-semibold">
          <AlertIcon width={16} height={16} />
          {error}
        </p>
      )}
    </div>
  )
}

export default function Contact() {
  const { t } = useTranslation()
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')

  const update = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((err) => ({ ...err, [name]: undefined }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const found = validateContact(values)
    setErrors(found)
    if (Object.keys(found).length) {
      document.getElementById(`contact-${Object.keys(found)[0]}`)?.focus()
      return
    }
    if (values._gotcha) {
      setStatus('success')
      return
    }
    setStatus('sending')
    try {
      const result = await sendContact({
        name: values.name.trim(),
        email: values.email.trim(),
        service: t(`contact.options.${values.service}`),
        message: values.message.trim(),
      })
      setStatus(result)
      if (result === 'success') setValues(EMPTY)
    } catch {
      setStatus('failed')
    }
  }

  const input =
    'w-full rounded-xl border-2 border-ink bg-field px-4 py-3.5 text-fg placeholder:text-muted aria-[invalid=true]:border-henna aria-[invalid=true]:border-dashed dark:border-line dark:aria-[invalid=true]:border-[#ffb38a]'
  const describe = (f) => (errors[f] ? `contact-${f}-error` : undefined)

  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-7xl px-5 pt-8 pb-24 md:px-8">
      <div className="grid gap-10 rounded-lg bg-saffron p-7 text-ink md:p-12 lg:grid-cols-[5fr_7fr] lg:gap-12 dark:bg-surface dark:text-fg">
        <div className="flex flex-col gap-5">
          <p className="text-sm font-semibold tracking-[0.16em] uppercase dark:text-accent">{t('contact.eyebrow')}</p>
          <h2 id="contact-title" className="font-display text-4xl leading-none font-bold md:text-5xl">
            {t('contact.title')}
          </h2>
          <p className="text-lg leading-relaxed">{t('contact.text')}</p>
          <a
            href={whatsappLink(t('contact.whatsappText'))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 self-start rounded-xl bg-ink px-6 py-4 font-semibold text-sand dark:bg-accent dark:text-ink"
          >
            <WhatsAppIcon />
            {t('contact.whatsapp')}
          </a>
          <ul className="mt-2 flex flex-col gap-3 text-[15px]">
            <li className="flex items-center gap-3">
              <MailIcon />
              <a href={`mailto:${CONTACT.email}`} className="underline-offset-4 hover:underline">
                {CONTACT.email}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <PhoneIcon />
              <a href={CONTACT.phoneHref} dir="ltr" className="underline-offset-4 hover:underline">
                {CONTACT.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <PinIcon />
              {t('contact.place')}
            </li>
          </ul>
        </div>

        <form data-reveal noValidate onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2" aria-describedby="contact-status">
          <Field id="contact-name" label={t('contact.name')} error={errors.name && t(errors.name)}>
            <input id="contact-name" name="name" autoComplete="name" value={values.name} onChange={update}
              aria-invalid={Boolean(errors.name)} aria-describedby={describe('name')} className={input} />
          </Field>
          <Field id="contact-email" label={t('contact.email')} error={errors.email && t(errors.email)}>
            <input id="contact-email" name="email" type="email" autoComplete="email" dir="ltr" value={values.email} onChange={update}
              aria-invalid={Boolean(errors.email)} aria-describedby={describe('email')} className={`${input} text-start`} />
          </Field>
          <div className="sm:col-span-2">
            <Field id="contact-service" label={t('contact.service')}>
              <select id="contact-service" name="service" value={values.service} onChange={update} className={input}>
                {SERVICES.map((s) => (
                  <option key={s} value={s}>
                    {t(`contact.options.${s}`)}
                  </option>
                ))}
              </select>
            </Field>
          </div>
          <div className="sm:col-span-2">
            <Field id="contact-message" label={t('contact.message')} error={errors.message && t(errors.message)}>
              <textarea id="contact-message" name="message" rows={5} value={values.message} onChange={update}
                aria-invalid={Boolean(errors.message)} aria-describedby={describe('message')} className={`${input} resize-y`} />
            </Field>
          </div>
          {/* Honeypot: hidden from people, bots fill it in */}
          <div aria-hidden="true" className="sr-only">
            <label htmlFor="contact-gotcha">Leave this empty</label>
            <input id="contact-gotcha" name="_gotcha" tabIndex={-1} autoComplete="off" value={values._gotcha} onChange={update} />
          </div>
          <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
            <button
              type="submit"
              disabled={status === 'sending'}
              className="min-h-12 rounded-xl bg-ink px-7 font-semibold text-sand disabled:opacity-60 dark:bg-accent dark:text-ink"
            >
              {status === 'sending' ? t('contact.sending') : t('contact.send')}
            </button>
            <p id="contact-status" role="status" aria-live="polite" className="font-semibold">
              {['success', 'failed', 'notConfigured'].includes(status) && t(`contact.${status}`)}
            </p>
          </div>
        </form>
      </div>
    </section>
  )
}
