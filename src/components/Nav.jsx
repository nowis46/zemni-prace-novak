import { useState, useEffect } from 'react'
import { useContent } from '../context/ContentContext.jsx'
import { PhoneIcon, telHref } from './Phone.jsx'

const links = [
  { label: 'Služby', href: '#sluzby' },
  { label: 'O nás', href: '#onas' },
  { label: 'Technika', href: '#technika' },
  { label: 'Realizace', href: '#projekty' },
  { label: 'Kontakt', href: '#kontakt' },
]

export default function Nav() {
  const { get } = useContent()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20)
      const y = window.scrollY + 160
      let cur = ''
      links.forEach((l) => {
        const s = document.querySelector(l.href)
        if (s && s.offsetTop <= y) cur = l.href
      })
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        cur = links[links.length - 1].href
      }
      setActive(cur)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`top${scrolled ? ' scrolled' : ''}`} id="top">
      <div className="wrap bar">
        <a className="brand" href="#" aria-label="Zemní práce Novák – nahoru">
          Zemní Práce Novák
        </a>
        <button
          className="burger"
          aria-expanded={open}
          aria-controls="nav"
          aria-label="Menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span />
        </button>
        <nav className={`main${open ? ' open' : ''}`} id="nav" aria-label="Hlavní menu">
          {links.map((l) => (
            <a
              key={l.href}
              className={`nl${active === l.href ? ' active' : ''}`}
              href={l.href}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a className="btn sm" href={telHref(get('contact_phone'))}>
            <PhoneIcon />
            Poptat stroj
          </a>
        </nav>
      </div>
    </header>
  )
}
