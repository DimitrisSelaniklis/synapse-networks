import { useCallback, useEffect, useRef, useState } from 'react'
import { Seo, Head, Cta } from '../ui.jsx'
import { photos, categories } from '../photos.js'

function Lightbox({ items, index, onClose, onMove }) {
  const x0 = useRef(null)
  const p = items[index]

  useEffect(() => {
    const key = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onMove(1)
      if (e.key === 'ArrowLeft') onMove(-1)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', key)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', key)
    }
  }, [onClose, onMove])

  return (
    <div
      className="lb"
      role="dialog"
      aria-modal="true"
      aria-label="Φωτογραφία έργου"
      onClick={onClose}
      onTouchStart={(e) => (x0.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const d = e.changedTouches[0].clientX - x0.current
        if (Math.abs(d) > 50) onMove(d < 0 ? 1 : -1)
      }}
    >
      <button className="lb-x" aria-label="Κλείσιμο" onClick={onClose}>×</button>
      <button className="lb-n lb-prev" aria-label="Προηγούμενη" onClick={(e) => { e.stopPropagation(); onMove(-1) }}>‹</button>
      <img src={p.full} alt={p.alt} onClick={(e) => e.stopPropagation()} />
      <button className="lb-n lb-next" aria-label="Επόμενη" onClick={(e) => { e.stopPropagation(); onMove(1) }}>›</button>
      <span className="lb-c mono">{index + 1} / {items.length}</span>
    </div>
  )
}

export default function Projects() {
  const [cat, setCat] = useState('all')
  const [open, setOpen] = useState(null)
  const items = cat === 'all' ? photos : photos.filter((p) => p.c === cat)
  const close = useCallback(() => setOpen(null), [])
  const move = useCallback((d) => setOpen((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length])

  return (
    <>
      <Seo title="Έργα | Synapse Networks" description="Φωτογραφίες από εγκαταστάσεις οπτικών ινών, racks, patch panels και μετρήσεις OTDR." />
      <div className="wrap">
        <Head kicker="Έργα" title="Από τα έργα μας" lead="Συγκολλήσεις, racks, patch panels και μετρήσεις από πραγματικές εγκαταστάσεις." />
        <div className="filters" role="tablist" aria-label="Κατηγορίες">
          {categories.map(([k, label]) => (
            <button key={k} role="tab" aria-selected={cat === k} className={cat === k ? 'on' : ''} onClick={() => setCat(k)}>
              {label}
            </button>
          ))}
        </div>
        <div className="masonry">
          {items.map((p, i) => (
            <button key={p.n} className="shot" onClick={() => setOpen(i)} aria-label={`Μεγέθυνση: ${p.alt}`}>
              <img src={p.thumb} alt={p.alt} width={p.w} height={p.h} loading="lazy" />
            </button>
          ))}
        </div>
      </div>
      {open !== null && <Lightbox items={items} index={open} onClose={close} onMove={move} />}
      <Cta />
    </>
  )
}
