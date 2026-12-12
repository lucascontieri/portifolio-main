import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { profile, stack, projects, experience } from './data'
import SplitText from './components/SplitText'
import Reveal from './components/Reveal'
import SpotlightCard from './components/SpotlightCard'
import Magnet from './components/Magnet'
import Marquee from './components/Marquee'
import Cursor from './components/Cursor'
import Repos from './components/Repos'

export default function App() {
  // Scroll suave (Lenis) sincronizado com o GSAP
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.09 })
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (t) => lenis.raf(t * 1000)
    gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0)
    // parallax suave da foto ao rolar
    const tw = gsap.to('.photo', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } })
    return () => { tw.scrollTrigger?.kill(); tw.kill(); gsap.ticker.remove(tick); lenis.destroy() }
  }, [])

  return (
    <>
      <Cursor />
      <header className="nav">
        <a href="#top" className="logo">LC<span>©</span></a>
        <nav>
          <a href="#projetos">Projetos</a><a href="#sobre">Sobre</a><a href="#trajetoria">Trajetória</a><a href="#contato">Contato</a>
        </nav>
      </header>

      <main id="top">
        {/* HERO */}
        <section className="hero">
          <div className="glow" />
          <img className="photo" src="/profile.webp" alt="Foto de Lucas Contieri" width="1100" fetchpriority="high" />
          <p className="eyebrow">{profile.role} · {profile.location}</p>
          <h1 className="mega" aria-label="Lucas Contieri">
            <SplitText as="span" className="line" text="Lucas" />
            <SplitText as="span" className="line" text="Contieri" delay={0.15} />
          </h1>
          <Reveal delay={300}>
            <p className="lead">Construo produtos <em>web e mobile</em> do banco de dados à experiência final, com Java, Spring Boot, React e Flutter.</p>
          </Reveal>
          <div className="scroll">role ↓</div>
        </section>

        <Marquee items={stack} />

        {/* PROJETOS */}
        <section id="projetos" className="sec">
          <SplitText text="Projetos selecionados" className="h2" />
          <div className="grid">
            {projects.map((p, i) => (
              <Reveal key={p.title} delay={i * 120}>
                <SpotlightCard>
                  <span className="tag">{p.tag}</span>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                  <ul>{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
                  <a href={p.link} target="_blank" rel="noreferrer">{p.cta}</a>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
          <h3 className="sub">Repositórios no GitHub <small>· atualizado automaticamente</small></h3>
          <Repos exclude={['welltrack']} />
        </section>

        {/* SOBRE */}
        <section id="sobre" className="sec about">
          <SplitText text="Sobre" className="h2" />
          <Reveal>
            <p className="big">Desenvolvedor full stack com base sólida em engenharia de software: APIs RESTful seguras, modelagem relacional, SOLID, Clean Code, testes automatizados e deploy em nuvem — aplicando IA ao ciclo de desenvolvimento.</p>
          </Reveal>
        </section>

        {/* TRAJETÓRIA */}
        <section id="trajetoria" className="sec">
          <SplitText text="Trajetória" className="h2" />
          <div className="timeline">
            {experience.map((e, i) => (
              <Reveal key={e.what} delay={i * 100} className="row">
                <span className="when">{e.when}</span>
                <div><h3>{e.what}</h3><b>{e.where}</b><p>{e.text}</p></div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* CONTATO */}
        <section id="contato" className="sec contact">
          <SplitText text="Vamos construir algo juntos?" as="h2" className="mega sm" />
          <Magnet><a className="cta" href={`mailto:${profile.email}`}>Fale comigo</a></Magnet>
          <div className="links">
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={`mailto:${profile.email}`}>E-mail</a>
          </div>
        </section>
      </main>
      <footer className="foot">© {new Date().getFullYear()} Lucas Contieri · Contieri Labs</footer>
    </>
  )
}
