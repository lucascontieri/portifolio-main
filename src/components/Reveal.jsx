import { useEffect, useRef } from 'react'
// Fade-in com leve deslocamento (IntersectionObserver, sem dependências)
export default function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null)

  useEffect(() => {
    let io

    const start = () => {
      io = new IntersectionObserver(([e]) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.disconnect() }
      }, { threshold: 0.15 })
      io.observe(ref.current)
    }

    if (document.documentElement.classList.contains('is-ready')) start()
    else addEventListener('site-ready', start, { once: true })

    return () => {
      removeEventListener('site-ready', start)
      io?.disconnect()
    }
  }, [])

  return <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>
}
