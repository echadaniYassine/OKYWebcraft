const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/* Returns an object of field -> translation key for every invalid field. */
export function validateContact({ name = '', email = '', message = '' }) {
  const errors = {}
  if (!name.trim()) errors.name = 'contact.errors.name'
  if (!EMAIL.test(email.trim())) errors.email = 'contact.errors.email'
  if (message.trim().length < 10) errors.message = 'contact.errors.message'
  return errors
}

export const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID

export async function sendContact(data, fetcher = fetch) {
  if (!FORMSPREE_ID) return 'notConfigured'
  const response = await fetcher(`https://formspree.io/f/${FORMSPREE_ID}`, {
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  return response.ok ? 'success' : 'failed'
}
