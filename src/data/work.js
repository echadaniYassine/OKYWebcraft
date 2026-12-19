import burger480 from '../assets/work/burger-480.webp'
import burger960 from '../assets/work/burger-960.webp'
import coffee480 from '../assets/work/coffee-480.webp'
import coffee960 from '../assets/work/coffee-960.webp'
import logo1480 from '../assets/work/logo1-480.webp'
import logo1960 from '../assets/work/logo1-960.webp'
import logo2480 from '../assets/work/logo2-480.webp'
import logo2960 from '../assets/work/logo2-960.webp'
import logo3480 from '../assets/work/logo3-480.webp'
import logo3960 from '../assets/work/logo3-960.webp'
import myde480 from '../assets/work/myde-480.webp'
import myde960 from '../assets/work/myde-960.webp'
import pasta480 from '../assets/work/pasta-480.webp'
import pasta960 from '../assets/work/pasta-960.webp'
import reel480 from '../assets/work/reel-480.webp'
import reel960 from '../assets/work/reel-960.webp'
import riad480 from '../assets/work/riad-480.webp'
import riad960 from '../assets/work/riad-960.webp'
import rimberio480 from '../assets/work/rimberio-480.webp'
import rimberio960 from '../assets/work/rimberio-960.webp'
import rime480 from '../assets/work/rime-480.webp'
import rime960 from '../assets/work/rime-960.webp'
import smartpath480 from '../assets/work/smartpath-480.webp'
import smartpath960 from '../assets/work/smartpath-960.webp'

const img = (small, large, width, height) => ({ src: large, srcSet: `${small} 480w, ${large} 960w`, width, height })

/* Real studio pieces, plus two studio samples for services with no published work yet. */
export const WORK = [
  { id: 'smartpath', category: 'web', sample: false, image: img(smartpath480, smartpath960, 960, 533), position: 'left center' },
  { id: 'riad', category: 'web', sample: true, image: img(riad480, riad960, 960, 600), position: 'left center' },
  { id: 'reel', category: 'video', sample: true, image: img(reel480, reel960, 960, 1200), position: 'center' },
  { id: 'rimberio', category: 'brand', sample: false, image: img(rimberio480, rimberio960, 960, 1621), position: 'top' },
  { id: 'rime', category: 'brand', sample: false, image: img(rime480, rime960, 960, 1621), position: 'top' },
  { id: 'myde', category: 'brand', sample: false, image: img(myde480, myde960, 960, 1621), position: 'top' },
  { id: 'logos', category: 'brand', sample: false, image: img(logo1480, logo1960, 960, 730), position: 'center', gallery: [img(logo1480, logo1960, 960, 730), img(logo2480, logo2960, 960, 730), img(logo3480, logo3960, 960, 730)] },
  { id: 'coffee', category: 'poster', sample: false, image: img(coffee480, coffee960, 960, 1111), position: 'center' },
  { id: 'pasta', category: 'poster', sample: false, image: img(pasta480, pasta960, 960, 1111), position: 'center' },
  { id: 'burger', category: 'poster', sample: false, image: img(burger480, burger960, 960, 1111), position: 'center' },
]

export const WORK_FILTERS = ['all', 'web', 'brand', 'poster', 'video']

export const HERO_IMAGES = {
  coffee: img(coffee480, coffee960, 960, 1111),
  rimberio: img(rimberio480, rimberio960, 960, 1621),
  smartpath: img(smartpath480, smartpath960, 960, 533),
  logo: img(logo1480, logo1960, 960, 730),
}
