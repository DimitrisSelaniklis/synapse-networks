import list from './gallery/index.json'

const f = import.meta.glob('./gallery/*.webp', { eager: true, query: '?url', import: 'default' })

export const categories = [
  ['all', 'Όλα'],
  ['splice', 'Συγκολλήσεις & κασέτες'],
  ['rack', 'Racks & υποδομές'],
  ['ot', 'Μετρήσεις OTDR'],
]
const alts = {
  splice: 'Συγκόλληση και οργάνωση οπτικών ινών σε κασέτα',
  rack: 'Εγκατάσταση rack και patch panel',
  ot: 'Μέτρηση οπτικής ίνας με OTDR',
}
export const photos = list.map((p, i) => ({
  ...p,
  alt: `${alts[p.c]} (${i + 1})`,
  thumb: f[`./gallery/${p.n}-t.webp`],
  full: f[`./gallery/${p.n}-l.webp`],
}))
export const featured = ['g00', 'g06', 'g14', 'g17', 'g22', 'g24'].map((n) => photos.find((p) => p.n === n)).filter(Boolean)
export const heroImg = f['./gallery/hero.webp']
export const rackImg = f['./gallery/rack.webp']
export const logo = f['./gallery/logo.webp']
