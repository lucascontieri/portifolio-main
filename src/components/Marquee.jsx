import { useEffect, useRef } from 'react'
import { useI18n } from '../i18n'
import { TECH } from '../techIcons'

const REPEAT = 4 // cópias suficientes para telas largas sem emendas
const BASE = 62 // px/s: velocidade mais calma e contínua

// Faixa infinita de logos: base automática, aceleração pelo scroll,
// fade nas bordas, spotlight no cursor e pausa no hover (React Bits style)
export default function Marquee({ items }) {
  const { c } = useI18n()
  const trackRef = useRef(null)
  const wrapRef = useRef(null)

  useEffect(() => {
    const track = trackRef.current
    const wrap = wrapRef.current
    if (!track || !wrap) return

    // Com "reduzir movimento" a faixa continua viva, só que mais devagar
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const touchScroll = matchMedia('(pointer: coarse)').matches || innerWidth <= 760
    const baseSpeed = reduce ? BASE * 0.55 : BASE
    const boostFactor = reduce ? 0.45 : 1
    // Touch scroll deltas are larger and burstier than wheel deltas. Keep their impulse small.
    const scrollSensitivity = touchScroll ? 8 : 32
    const maxBoost = touchScroll ? 170 : 1000
    const reverseBoost = touchScroll ? 1 : 1.25
    const attack = touchScroll ? 6 : 10
    const release = touchScroll ? 3.2 : 2.4

    let x = 0
    let boost = 0
    let loop = 0
    let visible = true
    let lastY = window.scrollY
    let lastT = performance.now()
    let raf = 0

    const measure = () => {
      const first = track.children[0]
      const next = track.children[1]
      loop = first && next ? next.offsetLeft - first.offsetLeft : track.scrollWidth / 2
    }

    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(track)

    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting }, { rootMargin: '120px' })
    io.observe(wrap)

    // Spotlight que acompanha o ponteiro sobre a faixa
    const move = (e) => {
      const r = wrap.getBoundingClientRect()
      wrap.style.setProperty('--mx', `${e.clientX - r.left}px`)
      wrap.style.setProperty('--my', `${e.clientY - r.top}px`)
    }
    const enter = (e) => {
      if (e.pointerType !== 'mouse') return
      wrap.style.setProperty('--spot', '1')
    }
    const leave = (e) => {
      if (e.pointerType !== 'mouse') return
      wrap.style.setProperty('--spot', '0')
    }

    wrap.addEventListener('pointermove', move)
    wrap.addEventListener('pointerenter', enter)
    wrap.addEventListener('pointerleave', leave)

    const tick = (now) => {
      const dt = Math.min((now - lastT) / 1000, 0.05)
      lastT = now

      const y = window.scrollY
      const delta = y - lastY
      lastY = y

      // Scrollar acelera a faixa; subir a página dá um impulso extra.
      // Ataque rápido e desaceleração gradual, para o efeito durar.
      const target = Math.min(Math.abs(delta) * scrollSensitivity, maxBoost) * (delta < 0 ? reverseBoost : 1) * boostFactor
      // Damping exponencial mantém a aceleração independente da taxa de quadros.
      const ease = 1 - Math.exp(-dt * (target > boost ? attack : release))
      boost += (target - boost) * ease
      if (boost < 0.1) boost = 0

      if (visible && !document.hidden) {
        x -= (baseSpeed + boost) * dt
        if (loop > 0) {
          while (x <= -loop) x += loop
          while (x > 0) x -= loop
        }
        const skew = Math.min(boost * 0.00115, 1.15)
        track.style.transform = `translate3d(${x}px,0,0) skewX(${skew}deg)`
      }

      raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      wrap.removeEventListener('pointermove', move)
      wrap.removeEventListener('pointerenter', enter)
      wrap.removeEventListener('pointerleave', leave)
      track.style.transform = ''
    }
  }, [items.length])

  const techs = items.map((name) => ({ name, ...TECH[name] })).filter((t) => t.Icon)

  const row = Array.from({ length: REPEAT }, (_, set) => (
    <div className="set" key={set} aria-hidden={set > 0 || undefined}>
      {techs.map(({ name, Icon, img, color }) => (
        <span
          className="tech-logo"
          key={name}
          role="img"
          aria-label={name}
          title={name}
          style={{ '--brand': color }}
        >
          {img
            ? <img src={img} alt="" loading="eager" decoding="async" draggable="false" />
            : <Icon aria-hidden="true" focusable="false" />}
        </span>
      ))}
    </div>
  ))

  return (
    <div className="marquee" ref={wrapRef} role="region" aria-label={c.marquee.label}>
      <div className="track" ref={trackRef}>{row}</div>
    </div>
  )
}
