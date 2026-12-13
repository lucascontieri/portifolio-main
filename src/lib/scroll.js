// Instância global do Lenis para navegação suave entre seções
let lenis = null

export function setLenis(instance) {
  lenis = instance
}

export function scrollToSection(target) {
  if (target === '#top') {
    if (lenis) lenis.scrollTo(0, { duration: 1.4 })
    else window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }

  const el = document.querySelector(target)
  if (!el) return
  if (lenis) lenis.scrollTo(el, { offset: -20, duration: 1.3 })
  else el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export function stopScroll() {
  lenis?.stop()
}

export function startScroll() {
  lenis?.start()
}
