import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { profile } from '../data'
import { useI18n } from '../i18n'
import { scrollToSection } from '../lib/scroll'
import Reveal from './Reveal'

gsap.registerPlugin(ScrollTrigger)

const clock = new Intl.DateTimeFormat('pt-BR', {
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
  timeZone: 'America/Sao_Paulo',
})

function useLocalTime() {
  const [time, setTime] = useState(() => clock.format(new Date()))

  useEffect(() => {
    const id = setInterval(() => setTime(clock.format(new Date())), 20000)
    return () => clearInterval(id)
  }, [])

  return time
}

// Footer editorial: CTA, navegação, redes, fuso local e wordmark gigante
export default function Footer() {
  const { c } = useI18n()
  const f = c.footer
  const time = useLocalTime()
  const wordRef = useRef(null)
  const year = new Date().getFullYear()

  // Deslocamento sutil do wordmark conforme o scroll
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const word = wordRef.current
    if (!word) return

    const ctx = gsap.context(() => {
      gsap.fromTo(word, { xPercent: 4 }, {
        xPercent: -4,
        ease: 'none',
        scrollTrigger: { trigger: word, start: 'top bottom', end: 'bottom top', scrub: 0.7 },
      })
    }, word)

    return () => ctx.revert()
  }, [])

  const go = (e, href) => {
    e.preventDefault()
    scrollToSection(href)
    history.replaceState(null, '', href)
  }

  const spotlight = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`)
  }

  const nav = [
    { href: '#projetos', label: c.header.projects },
    { href: '#sobre', label: c.header.about },
    { href: '#trajetoria', label: c.header.experience },
    { href: '#formacao', label: c.header.education },
    { href: '#certificacoes', label: c.header.certifications },
  ]

  const social = [
    { href: profile.github, label: 'GitHub' },
    { href: profile.linkedin, label: 'LinkedIn' },
    { href: profile.companyLinkedin, label: 'Contieri Labs' },
    { href: `mailto:${profile.email}`, label: c.contact.email },
  ]

  const ring = `${f.top} · ${f.top} · ${f.top} · `

  return (
    <footer className="footer">
      <div className="footer-grid-bg" aria-hidden="true" />
      <div className="footer-glow" aria-hidden="true" />

      <div className="footer-inner">
        <div className="footer-top">
          <Reveal>
            <p className="footer-eyebrow"><i aria-hidden="true" />{f.eyebrow}</p>
            <h2 className="footer-title">{f.titleA} <em>{f.titleB}</em></h2>
            <p className="footer-lead">{f.lead}</p>
          </Reveal>

          <Reveal delay={120}>
            <a
              className="footer-mail"
              href={`mailto:${profile.email}`}
              onPointerMove={spotlight}
            >
              <span className="footer-mail-text">{profile.email}</span>
              <i className="footer-mail-arrow" aria-hidden="true">↗</i>
            </a>
          </Reveal>
        </div>

        <Reveal className="footer-cols-wrap">
          <div className="footer-cols">
            <div className="footer-col">
              <span className="footer-label">{f.nav}</span>
              <nav aria-label={f.nav}>
                {nav.map((l) => (
                  <a key={l.href} href={l.href} onClick={(e) => go(e, l.href)}>
                    {l.label}<i aria-hidden="true">↗</i>
                  </a>
                ))}
              </nav>
            </div>

            <div className="footer-col">
              <span className="footer-label">{f.social}</span>
              <nav aria-label={f.social}>
                {social.map((l) => (
                  <a key={l.label} href={l.href} target="_blank" rel="noreferrer">
                    {l.label}<i aria-hidden="true">↗</i>
                  </a>
                ))}
              </nav>
            </div>

            <div className="footer-col footer-col-info">
              <span className="footer-label">{f.base}</span>
              <p className="footer-place">{f.location}</p>
              <p className="footer-clock">
                <span className="footer-time">{time}</span>
                <span className="footer-time-label">{f.time}</span>
              </p>
              <p className="footer-status"><i aria-hidden="true" />{f.status}</p>
            </div>

            <div className="footer-col footer-col-top">
              <button
                className="footer-topbtn"
                type="button"
                onClick={() => scrollToSection('#top')}
                aria-label={f.top}
              >
                <svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">
                  <defs>
                    <path id="footerTopPath" d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0" />
                  </defs>
                  <text>
                    <textPath href="#footerTopPath" startOffset="0" textLength="236" lengthAdjust="spacing">
                      {ring}
                    </textPath>
                  </text>
                </svg>
                <span className="footer-topbtn-arrow" aria-hidden="true">↑</span>
              </button>
            </div>
          </div>
        </Reveal>

        <div className="footer-brand" aria-hidden="true">
          <span className="footer-wordmark" ref={wordRef}>
            {f.wordmark}<sup>©</sup>
          </span>
        </div>

        <Reveal delay={100}>
          <div className="footer-bottom">
            <span>© {year} Lucas Contieri · Contieri Labs</span>
            <span>{f.rights}</span>
            <span className="footer-made">{f.made}</span>
          </div>
        </Reveal>
      </div>
    </footer>
  )
}
