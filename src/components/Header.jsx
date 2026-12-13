import { useEffect, useRef, useState } from 'react'
import { profile } from '../data'
import { useI18n } from '../i18n'
import { scrollToSection, stopScroll, startScroll } from '../lib/scroll'

const SECTIONS = [
  { id: 'projetos', key: 'projects' },
  { id: 'sobre', key: 'about' },
  { id: 'trajetoria', key: 'experience' },
  { id: 'formacao', key: 'education' },
  { id: 'certificacoes', key: 'certifications' },
  { id: 'contato', key: 'contact' },
]

// Header flutuante com glassmorphism, scrollspy, seletor de idioma e menu mobile
export default function Header() {
  const { c, lang, setLang } = useI18n()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const lastY = useRef(0)
  const ticking = useRef(false)
  const hold = useRef(0)

  const links = SECTIONS.map(({ id, key }) => ({ href: `#${id}`, label: c.header[key] }))

  useEffect(() => {
    lastY.current = window.scrollY

    const onScroll = () => {
      if (ticking.current) return
      ticking.current = true
      requestAnimationFrame(() => {
        const y = window.scrollY
        const delta = y - lastY.current
        setScrolled(y > 20)

        if (!open && performance.now() > hold.current) {
          if (y > 180 && delta > 6) setHidden(true)
          else if (delta < -6 || y < 180) setHidden(false)
        }

        const atBottom = Math.ceil(y + innerHeight) >= document.documentElement.scrollHeight - 2
        if (atBottom) setActive('#contato')
        else if (y < 200) setActive('')

        lastY.current = y
        ticking.current = false
      })
    }

    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [open])

  // Marca a seção atual no menu
  useEffect(() => {
    const sections = SECTIONS
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean)
    if (!sections.length) return

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(`#${entry.target.id}`)
      })
    }, { rootMargin: '-42% 0px -52% 0px', threshold: 0 })

    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  // Trava o scroll com o menu aberto e fecha no ESC / resize
  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open)
    if (open) stopScroll()
    else startScroll()

    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    const onResize = () => { if (innerWidth > 780) setOpen(false) }
    addEventListener('keydown', onKey)
    addEventListener('resize', onResize)

    return () => {
      document.documentElement.classList.remove('menu-open')
      removeEventListener('keydown', onKey)
      removeEventListener('resize', onResize)
    }
  }, [open])

  const go = (e, href) => {
    e.preventDefault()
    setOpen(false)
    setHidden(false)
    hold.current = performance.now() + 1800
    startScroll()
    scrollToSection(href)
    history.replaceState(null, '', href)
  }

  return (
    <>
      <header className={`nav ${scrolled ? 'scrolled' : ''} ${hidden ? 'hidden' : ''} ${open ? 'open' : ''}`}>
        <div className="nav-inner">
          <a href="#top" className="logo" onClick={(e) => go(e, '#top')} aria-label={c.header.home}>
            <span className="logo-mark" aria-hidden="true"><span className="logo-initials">LC</span><span className="logo-copyright">©</span></span>
          </a>

          <nav className="nav-links" aria-label={c.header.mainNav}>
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={active === l.href ? 'active' : ''}
                aria-current={active === l.href ? 'true' : undefined}
                onClick={(e) => go(e, l.href)}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="nav-end">
            <div className="lang-switch" role="group" aria-label={c.header.language}>
              <button
                type="button"
                lang="pt-BR"
                aria-pressed={lang === 'pt'}
                onClick={() => setLang('pt')}
              >
                PT
              </button>
              <button
                type="button"
                lang="en"
                aria-pressed={lang === 'en'}
                onClick={() => setLang('en')}
              >
                EN
              </button>
            </div>

            <a className="nav-cta" href="#contato" onClick={(e) => go(e, '#contato')}>
              {c.header.cta} <i>↗</i>
            </a>
            <button
              className="nav-toggle"
              type="button"
              aria-label={open ? c.header.closeMenu : c.header.openMenu}
              aria-expanded={open}
              aria-controls="menu"
              onClick={() => { setOpen((v) => !v); setHidden(false) }}
            >
              <span /><span />
            </button>
          </div>
        </div>
      </header>

      <div id="menu" className={`menu ${open ? 'open' : ''}`} aria-hidden={!open}>
        <nav className="menu-links" aria-label={c.header.menu}>
          {links.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              tabIndex={open ? 0 : -1}
              style={{ transitionDelay: open ? `${0.18 + i * 0.06}s` : '0s' }}
              onClick={(e) => go(e, l.href)}
            >
              <small>0{i + 1}</small>{l.label}
            </a>
          ))}
        </nav>
        <div className="menu-foot">
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </div>
      </div>
    </>
  )
}
