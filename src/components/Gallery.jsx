import { useState, useEffect, useCallback, useRef } from 'react'
import { useContent } from '../context/ContentContext.jsx'
import { EditableText, EditableImage } from './admin/Editable.jsx'

const reveal = ['rl', 'rr', 'rl', 'rr', 'rv']

export default function Gallery() {
  const { get, isAdmin } = useContent()
  const [open, setOpen] = useState(null)
  const lastFocus = useRef(null)
  const closeRef = useRef(null)

  const shots = [1, 2, 3, 4, 5].map((n) => ({
    src: get(`gallery_${n}_image`),
    label: get(`gallery_${n}_label`),
  }))

  const show = useCallback((i) => setOpen((i + 5) % 5), [])
  const close = useCallback(() => {
    setOpen(null)
    lastFocus.current?.focus?.()
  }, [])

  useEffect(() => {
    if (open === null) return undefined
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowLeft') show(open - 1)
      if (e.key === 'ArrowRight') show(open + 1)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open, close, show])

  const touchX = useRef(null)

  return (
    <section id="projekty" className="sec band">
      <div className="wrap">
        <h2 className="rv">Realizace.</h2>
        <div className="gallery" id="gallery">
          {shots.map((g, i) => (
            <figure key={i} className={isAdmin ? '' : reveal[i]}>
              {isAdmin ? (
                <div className="adm">
                  <EditableImage
                    contentKey={`gallery_${i + 1}_image`}
                    alt={`Gallery ${i + 1}`}
                    loading="lazy"
                  />
                  <div className="gcap">
                    <EditableText contentKey={`gallery_${i + 1}_label`} tag="span" />
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  className="ph"
                  aria-label={`Zvětšit: ${g.label}`}
                  onClick={(e) => {
                    lastFocus.current = e.currentTarget
                    show(i)
                  }}
                >
                  <img src={g.src} alt={g.label} loading="lazy" />
                  <span className="cap">{g.label}</span>
                </button>
              )}
            </figure>
          ))}
        </div>
      </div>

      <div
        className={`lb${open !== null ? ' open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Fotografie"
        onClick={(e) => e.target === e.currentTarget && close()}
        onTouchStart={(e) => { touchX.current = e.touches[0].clientX }}
        onTouchEnd={(e) => {
          if (touchX.current === null || open === null) return
          const d = e.changedTouches[0].clientX - touchX.current
          if (Math.abs(d) > 50) show(open + (d < 0 ? 1 : -1))
          touchX.current = null
        }}
      >
        {open !== null && (
          <>
            <span className="count">{open + 1} / {shots.length}</span>
            <button type="button" className="x" ref={closeRef} aria-label="Zavřít" onClick={close}>×</button>
            <button type="button" className="p" aria-label="Předchozí" onClick={() => show(open - 1)}>‹</button>
            <button type="button" className="n" aria-label="Další" onClick={() => show(open + 1)}>›</button>
            <figure>
              <img src={shots[open].src} alt={shots[open].label} />
              <figcaption>{shots[open].label}</figcaption>
            </figure>
          </>
        )}
      </div>
    </section>
  )
}
