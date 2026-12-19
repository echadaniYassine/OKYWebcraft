export const CONTACT = {
  email: 'okywebcraft@gmail.com',
  phone: '+212 717-923103',
  phoneHref: 'tel:+212717923103',
  whatsapp: '212717923103',
}

export const SOCIAL = [
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/oky_webcraft/' },
  { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61572773007779' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/company/106179526' },
]

export const SECTIONS = ['services', 'work', 'process', 'about', 'contact']

export const whatsappLink = (text) =>
  `https://wa.me/${CONTACT.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`
