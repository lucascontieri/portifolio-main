import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

// Revela texto letra a letra ao entrar na tela (após o preloader).
// Ao trocar de idioma, títulos que já estão na tela aparecem direto,
// sem "sumir" para esperar um novo scroll.
export default function SplitText({ text, as: Tag = 'h2', className = '', delay = 0 }) {
  const ref = useRef(null)
  const built = useRef(false)

  useEffect(() => {
    let ctx

    const build = () => {
      const el = ref.current
      if (!el) return

      const isRebuild = built.current
      built.current = true
      const alreadyInView = isRebuild && el.getBoundingClientRect().top < innerHeight * 0.92

      ctx = gsap.context(() => {
        const tween = gsap.from('.ch', {
          yPercent: 110, opacity: 0, duration: 0.9, ease: 'power4.out',
          stagger: 0.025, delay,
          scrollTrigger: { trigger: el, start: 'top 92%' },
        })
        if (alreadyInView) tween.progress(1)
      }, ref)
    }

    if (document.documentElement.classList.contains('is-ready')) build()
    else addEventListener('site-ready', build, { once: true })

    return () => {
      removeEventListener('site-ready', build)
      ctx?.revert()
    }
  }, [delay, text])

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span className="word" key={i} aria-hidden="true">
          {[...w].map((c, j) => <span className="ch" key={j}>{c}</span>)}
          {'\u00A0'}
        </span>
      ))}
    </Tag>
  )
}
