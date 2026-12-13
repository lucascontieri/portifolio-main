import { useEffect, useRef } from 'react'

// Foto do hero com tilt 3D, brilho que segue o cursor e flutuação contínua
export default function HeroPhoto() {
  const layerRef = useRef(null)
  const tiltRef = useRef(null)

  useEffect(() => {
    const layer = layerRef.current
    const tilt = tiltRef.current
    const hero = layer?.closest('.hero')
    if (!layer || !tilt || !hero) return
    if (matchMedia('(pointer: coarse)').matches) return

    let raf = 0
    let tx = 0
    let ty = 0
    let cx = 0
    let cy = 0

    const render = () => {
      cx += (tx - cx) * 0.12
      cy += (ty - cy) * 0.12
      tilt.style.setProperty('--ry', `${cx * 10}deg`)
      tilt.style.setProperty('--rx', `${-cy * 8}deg`)
      tilt.style.setProperty('--px', `${cx * 28}px`)
      tilt.style.setProperty('--py', `${cy * 20}px`)
      tilt.style.setProperty('--gx', `${50 + cx * 46}%`)
      tilt.style.setProperty('--gy', `${50 + cy * 46}%`)
      layer.style.setProperty('--mx', `${50 + cx * 44}%`)
      layer.style.setProperty('--my', `${50 + cy * 44}%`)

      if (Math.abs(tx - cx) > 0.0005 || Math.abs(ty - cy) > 0.0005) {
        raf = requestAnimationFrame(render)
      } else {
        raf = 0
      }
    }

    const target = (clientX, clientY) => {
      const r = hero.getBoundingClientRect()
      tx = ((clientX - r.left) / r.width - 0.5) * 2
      ty = ((clientY - r.top) / r.height - 0.5) * 2
      if (!raf) raf = requestAnimationFrame(render)
    }

    const move = (e) => target(e.clientX, e.clientY)
    const leave = () => target(innerWidth / 2, innerHeight / 2)
    const enter = (e) => {
      tilt.style.setProperty('--ps', '1.02')
      move(e)
    }
    const out = () => {
      tilt.style.setProperty('--ps', '1')
      leave()
    }

    hero.addEventListener('pointermove', move)
    hero.addEventListener('pointerenter', enter)
    hero.addEventListener('pointerleave', out)

    return () => {
      cancelAnimationFrame(raf)
      hero.removeEventListener('pointermove', move)
      hero.removeEventListener('pointerenter', enter)
      hero.removeEventListener('pointerleave', out)
    }
  }, [])

  return (
    <div className="photo-layer" ref={layerRef} aria-hidden="true">
      <div className="photo-aura" />
      <div className="photo-float">
        <div className="photo-tilt" ref={tiltRef}>
          <div className="photo-halo" />
          <span className="photo-trace-clip" aria-hidden="true">
            <span className="photo-trace-glow">
              <span className="photo-trace" />
            </span>
          </span>
          <img className="photo" src="/profile.webp" alt="" width="1100" fetchpriority="high" />
          <span className="photo-scan" aria-hidden="true" />
          <span className="photo-glare" />
        </div>
      </div>
      <span className="photo-orbit o1" />
      <span className="photo-orbit o2" />
    </div>
  )
}
