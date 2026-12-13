import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { useI18n } from '../i18n'

// Entrada do site: contador, reveal tipográfico e cortina de saída
export default function Preloader({ onDone }) {
  const { c } = useI18n()
  const rootRef = useRef(null)
  const numRef = useRef(null)
  const barRef = useRef(null)
  const doneRef = useRef(onDone)
  doneRef.current = onDone

  useEffect(() => {
    const root = rootRef.current
    const html = document.documentElement
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const q = gsap.utils.selector(root)
    const state = { v: 0 }
    const animations = []
    const timers = []
    let exitCall = null
    let exited = false
    let cancelled = false

    const progress = () => {
      const v = Math.round(state.v)
      if (numRef.current) numRef.current.textContent = String(v).padStart(2, '0')
      if (barRef.current) barRef.current.style.transform = `scaleX(${state.v / 100})`
    }

    const wait = (ms) => new Promise((resolve) => {
      timers.push(setTimeout(resolve, ms))
    })

    const exit = () => {
      if (exited) return
      exited = true

      // Libera o site no mesmo instante em que a cortina começa a subir
      html.classList.remove('is-loading')
      html.classList.add('is-ready')
      dispatchEvent(new Event('site-ready'))
      doneRef.current?.()

      const tl = gsap.timeline({ onComplete: () => { root.style.display = 'none' } })
        .to(q('.pl-top, .pl-center, .pl-bottom'), {
          y: -26, opacity: 0, duration: reduce ? 0.2 : 0.55,
          ease: 'power2.in', stagger: 0.03,
        })
        .to(root, {
          clipPath: 'inset(0 0 100% 0)',
          duration: reduce ? 0.35 : 1.05,
          ease: 'power4.inOut',
        }, reduce ? 0 : 0.06)

      animations.push(tl)
    }

    progress()

    const intro = gsap.timeline({ defaults: { ease: 'power3.out' } })
      .from(q('.pl-top > span'), {
        yPercent: 130, opacity: 0, duration: reduce ? 0.2 : 0.8, stagger: 0.08,
      }, 0)
      .from(q('.pl-line > span'), {
        yPercent: 120, duration: reduce ? 0.3 : 1.15, stagger: 0.1, ease: 'power4.out',
      }, 0.08)
      .from(q('.pl-tag, .pl-bottom > *'), {
        y: 18, opacity: 0, duration: reduce ? 0.2 : 0.7, stagger: 0.07,
      }, reduce ? 0 : 0.45)
    animations.push(intro)

    const counter = gsap.to(state, {
      v: 92, duration: reduce ? 0.25 : 1.8, ease: 'power2.out', onUpdate: progress,
    })
    animations.push(counter)

    // Espera o essencial (fonte + foto do hero) com tempo mínimo e limite máximo
    const imagesReady = new Promise((resolve) => {
      const img = document.querySelector('.photo')
      if (!img || img.complete) return resolve()
      img.addEventListener('load', resolve, { once: true })
      img.addEventListener('error', resolve, { once: true })
    })
    const fontsReady = document.fonts?.ready ?? Promise.resolve()

    Promise.race([
      Promise.all([wait(reduce ? 300 : 1700), imagesReady, fontsReady]),
      wait(3400),
    ]).then(() => {
      if (cancelled || exited) return
      counter.kill()
      const finish = gsap.to(state, {
        v: 100,
        duration: reduce ? 0.2 : 0.45,
        ease: 'power2.inOut',
        onUpdate: progress,
        onComplete: () => {
          exitCall = gsap.delayedCall(reduce ? 0.05 : 0.16, exit)
        },
      })
      animations.push(finish)
    })

    return () => {
      cancelled = true
      timers.forEach(clearTimeout)
      exitCall?.kill()
      animations.forEach((a) => a.kill())
      gsap.killTweensOf(state)
      if (!html.classList.contains('is-ready')) html.classList.remove('is-loading')
    }
  }, [])

  return (
    <div className="preloader" ref={rootRef} aria-hidden="true">
      <div className="pl-grid" />
      <div className="pl-top">
        <span>Contieri Labs</span>
        <span>{c.preloader.portfolio}</span>
      </div>

      <div className="pl-center">
        <div className="pl-word">
          <span className="pl-line"><span>Lucas</span></span>
          <span className="pl-line"><span>Contieri<i>©</i></span></span>
        </div>
        <p className="pl-tag">{c.preloader.role.split(' · ')[0]} <em>·</em> {c.preloader.role.split(' · ')[1]}</p>

        <div className="pl-meter">
          <div className="pl-count"><span ref={numRef}>00</span><small>%</small></div>
          <div className="pl-progress"><i ref={barRef} /></div>
        </div>
      </div>

      <div className="pl-bottom">
        <div className="pl-status"><i className="pl-pulse" />{c.preloader.loading}</div>
        <span className="pl-note">{c.preloader.note}</span>
      </div>
    </div>
  )
}
