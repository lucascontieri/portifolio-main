import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

// Revela texto letra a letra ao entrar na tela
export default function SplitText({ text, as: Tag = 'h2', className = '', delay = 0 }) {
  const ref = useRef(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.ch', {
        yPercent: 110, opacity: 0, duration: 0.9, ease: 'power4.out',
        stagger: 0.025, delay,
        scrollTrigger: { trigger: ref.current, start: 'top 92%' },
      })
    }, ref)
    return () => ctx.revert()
  }, [delay])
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
