import { useEffect, useRef } from 'react'
import gsap from 'gsap'
// Cursor customizado (desativado em telas touch)
export default function Cursor() {
  const ref = useRef(null)
  useEffect(() => {
    if (matchMedia('(pointer: coarse)').matches) return
    const x = gsap.quickTo(ref.current, 'x', { duration: 0.35, ease: 'power3' })
    const y = gsap.quickTo(ref.current, 'y', { duration: 0.35, ease: 'power3' })
    const move = (e) => { x(e.clientX); y(e.clientY) }
    const over = (e) => ref.current.classList.toggle('big', !!e.target.closest('a,button,.spot'))
    addEventListener('mousemove', move); addEventListener('mouseover', over)
    return () => { removeEventListener('mousemove', move); removeEventListener('mouseover', over) }
  }, [])
  return <div ref={ref} className="cursor" />
}
