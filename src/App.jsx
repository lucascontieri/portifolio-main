import { useCallback, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { profile, stack } from './data'
import { useI18n } from './i18n'
import { setLenis } from './lib/scroll'
import SplitText from './components/SplitText'
import Reveal from './components/Reveal'
import TypeText from './components/TypeText'
import SpotlightCard from './components/SpotlightCard'
import TechIcon from './components/TechIcon'
import Certifications from './components/Certifications'
import HeroPhoto from './components/HeroPhoto'
import Magnet from './components/Magnet'
import Marquee from './components/Marquee'
import Cursor from './components/Cursor'
import Repos from './components/Repos'
import Header from './components/Header'
import Preloader from './components/Preloader'
import Footer from './components/Footer'
import BrandLogo from './components/BrandLogo'
import Chatbot from './components/Chatbot'

export default function App() {
  const { c, lang } = useI18n()
  const [ready, setReady] = useState(false)
  const lenisRef = useRef(null)
  const handleLoaded = useCallback(() => setReady(true), [])

  // Scroll suave (Lenis) sincronizado com o GSAP
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)

    const lenis = new Lenis({ lerp: 0.09 })
    lenisRef.current = lenis
    setLenis(lenis)
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (t) => lenis.raf(t * 1000)
    gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0)

    // Segura a página até o preloader terminar
    if (!document.documentElement.classList.contains('is-ready')) lenis.stop()

    // parallax suave da foto ao rolar
    const tw = gsap.to('.photo', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } })

    return () => {
      tw.scrollTrigger?.kill(); tw.kill()
      gsap.ticker.remove(tick)
      lenis.destroy()
      setLenis(null)
    }
  }, [])

  // Entrada do hero quando a cortina do preloader sobe
  useEffect(() => {
    if (!ready) return

    lenisRef.current?.start()
    ScrollTrigger.refresh()

    const ctx = gsap.context(() => {
      const photo = document.querySelector('.photo')
      if (photo) {
        gsap.fromTo(
          photo,
          { opacity: 0, y: 60, scale: 0.97 },
          {
            opacity: matchMedia('(max-width: 760px)').matches ? 0.55 : 1,
            y: 0, scale: 1, duration: 1.4, ease: 'power3.out', delay: 0.1,
          }
        )
      }
      gsap.fromTo('.glow', { opacity: 0 }, { opacity: 1, duration: 1.8, ease: 'power2.out' })
    })

    return () => ctx.revert()
  }, [ready])

  // Recalcula as posições de scroll quando os textos mudam de idioma
  useEffect(() => {
    if (!ready) return
    const id = setTimeout(() => ScrollTrigger.refresh(), 180)
    return () => clearTimeout(id)
  }, [lang, ready])

  return (
    <>
      <Preloader onDone={handleLoaded} />
      <Cursor />
      <Header />

      <main id="top">
        {/* HERO */}
        <section className="hero">
          <div className="glow" />
          <HeroPhoto />
          <p className="eyebrow">{c.role}</p>
          <h1 className="mega" aria-label={profile.name}>
            <SplitText as="span" className="line" text="Lucas" />
            <SplitText as="span" className="line" text="Contieri" delay={0.15} />
          </h1>
          <Reveal delay={260}>
            <TypeText as="p" className="lead" segments={c.hero.lead} />
          </Reveal>
          <div className="scroll">{c.hero.scroll}</div>
        </section>

        <Marquee items={stack} />

        {/* PROJETOS */}
        <section id="projetos" className="sec">
          <SplitText text={c.sections.projects} className="h2" />
          <div className="grid">
            {c.projects.map((p, i) => (
              <Reveal key={p.title} delay={i * 120}>
                <SpotlightCard>
                  <span className="tag">{p.tag}</span>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                  <ul className="tech-row">
                    {p.tech.map((t) => <li key={t}><TechIcon name={t} /></li>)}
                  </ul>
                  <a href={p.link} target="_blank" rel="noreferrer">{p.cta}</a>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
          <h3 className="sub">{c.sections.repos} <small>{c.sections.reposNote}</small></h3>
          <Repos exclude={['welltrack']} />
        </section>

        {/* SOBRE */}
        <section id="sobre" className="sec about">
          <SplitText text={c.sections.about} className="h2" />
          <div className="about-copy">
            <Reveal>
              <p className="big">
                {c.about.big.pre}<em>{c.about.big.em}</em>{c.about.big.post}
              </p>
            </Reveal>
            <Reveal delay={90}>
              <p>{c.about.p1}</p>
            </Reveal>
            <Reveal delay={160}>
              <p>{c.about.p2}</p>
            </Reveal>
          </div>
        </section>

        {/* TRAJETÓRIA */}
        <section id="trajetoria" className="sec">
          <SplitText text={c.sections.experience} className="h2" />
          <div className="timeline">
            {c.experience.map((e, i) => (
              <Reveal key={`${e.company}-${e.role}`} delay={i * 80} className="row">
                <span className="when">{e.when}</span>
                <div className="job">
                  <div className="job-heading">
                    <BrandLogo name={e.company} />
                    <div className="job-heading-copy">
                      <h3>{e.role}</h3>
                      <b>{e.company}</b>
                    </div>
                  </div>
                  <span className="job-meta">{e.meta}{e.location ? ` · ${e.location}` : ''}</span>
                  {e.bullets?.length > 0 && (
                    <ul className="job-list">
                      {e.bullets.map((b) => <li key={b}>{b}</li>)}
                    </ul>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* FORMAÇÃO ACADÊMICA */}
        <section id="formacao" className="sec">
          <SplitText text={c.sections.education} className="h2" />
          <div className="edu-grid">
            {c.education.map((e, i) => (
              <Reveal key={e.school} delay={i * 100}>
                <article className="edu">
                  <div className="edu-top">
                    <span className="when">{e.when}</span>
                    <span className="edu-grade">{e.grade}</span>
                  </div>
                  <div className="edu-heading">
                    <BrandLogo name={e.school} />
                    <div>
                      <h3>{e.degree}</h3>
                      <b>{e.school}</b>
                    </div>
                  </div>
                  <p>{e.detail}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <Certifications />

        {/* CONTATO */}
        <section id="contato" className="sec contact">
          <SplitText text={c.sections.contact} as="h2" className="mega sm" />
          <Magnet><a className="cta" href={`mailto:${profile.email}`}>{c.contact.cta}</a></Magnet>
          <div className="links">
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={`mailto:${profile.email}`}>{c.contact.email}</a>
          </div>
        </section>
      </main>

      {/* Footer editorial com CTA, navegação e relógio local */}
      <Footer />
      <Chatbot />
    </>
  )
}
