import { useEffect, useRef } from 'react'
import { useContent } from '../context/ContentContext.jsx'
import { PhoneIcon, telHref } from './Phone.jsx'

export default function Hero() {
  const { isAdmin, get, uploadImage, uploading } = useContent()
  const bgRef = useRef(null)
  const fileInputRef = useRef(null)
  const heroSrc = get('hero_image') || '/assets/hero.png'

  useEffect(() => {
    const onScroll = () => {
      if (bgRef.current) {
        if (window.scrollY < window.innerHeight) bgRef.current.style.transform = `translateY(${window.scrollY * 0.14}px)`
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section id="hero" className="hero">
      <div ref={bgRef} className="pic" id="heroPic">
        <img
          src={heroSrc}
          alt="Zemní práce Novák — hero"
          fetchPriority="high"
        />
      </div>

      {/* Admin hero image button */}
      {isAdmin && (
        <div className="absolute top-16 left-6 z-[150]">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="bg-black/80 text-white flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm hover:bg-primary transition-colors shadow-lg"
          >
            <span className="material-symbols-outlined text-xl">photo_camera</span>
            {uploading['hero_image'] ? 'Nahrávám…' : 'Změnit hlavní foto'}
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => e.target.files[0] && uploadImage('hero_image', e.target.files[0])}
          />
        </div>
      )}

      <div className="wrap">
        <h1 aria-label="Architektura terénu s precizností.">
          <span><i>Architektura</i></span>
          <span><i>terénu</i></span>
          <span><i>s precizností.</i></span>
        </h1>
        <div className="cta">
          <a className="btn" href={telHref(get('contact_phone'))}>
            <PhoneIcon />
            Poptat realizaci
          </a>
          <a className="btn ghost" href="#technika">Prohlédnout techniku</a>
        </div>
      </div>
      <div className="scrollcue" aria-hidden="true" />
    </section>
  )
}
