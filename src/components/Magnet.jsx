import { useRef } from 'react'
import gsap from 'gsap'
// Elemento "magnético": acompanha o cursor levemente
export default function Magnet({ children, strength = 0.35 }) {
  const ref = useRef(null)
  const move = (e) => {
    const r = ref.current.getBoundingClientRect()
    gsap.to(ref.current, { x: (e.clientX - r.left - r.width / 2) * strength, y: (e.clientY - r.top - r.height / 2) * strength, duration: 0.4, ease: 'power3.out' })
  }
  const leave = () => gsap.to(ref.current, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1,0.4)' })
  return <div ref={ref} onMouseMove={move} onMouseLeave={leave} style={{ display: 'inline-block' }}>{children}</div>
}
