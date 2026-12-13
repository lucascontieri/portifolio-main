import { useEffect, useState } from 'react'
import { useI18n } from '../i18n'

const joinText = (segments) => segments.map((segment) => segment.text).join('')

const renderSegments = (segments, count) => {
  let remaining = count
  return segments.map((segment, index) => {
    const visible = segment.text.slice(0, Math.max(0, remaining))
    remaining -= segment.text.length
    if (!visible) return null
    return segment.em
      ? <em key={index}>{visible}</em>
      : <span key={index}>{visible}</span>
  })
}

// Máquina de escrever: começa após o preloader e reinicia ao trocar de idioma.
// O texto completo fica invisível por baixo para reservar o espaço e evitar
// que o layout do hero "pule" enquanto as letras aparecem.
export default function TypeText({
  segments,
  as: Tag = 'span',
  className = '',
  speed = 52,
  startDelay = 420,
  caret = true,
}) {
  const { lang } = useI18n()
  const full = joinText(segments)
  const total = full.length
  const runKey = `${lang}:${full}`
  const [typed, setTyped] = useState({ key: runKey, count: 0 })
  const count = typed.key === runKey ? typed.count : 0

  useEffect(() => {
    let cancelled = false
    let timer = 0
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const delayAfter = (char) => {
      let delay = speed
      if (/[.!?]/.test(char)) delay += speed * 3.5
      else if (/[,;:—]/.test(char)) delay += speed * 1.8
      else if (/\s/.test(char)) delay *= 0.72
      return reduce ? Math.max(12, delay * 0.5) : delay
    }

    setTyped({ key: runKey, count: 0 })

    const run = () => {
      timer = setTimeout(() => {
        let index = 0
        const tick = () => {
          if (cancelled) return
          index += 1
          setTyped({ key: runKey, count: index })
          if (index < total) timer = setTimeout(tick, delayAfter(full[index - 1]))
        }
        tick()
      }, startDelay)
    }

    if (document.documentElement.classList.contains('is-ready')) run()
    else addEventListener('site-ready', run, { once: true })

    return () => {
      cancelled = true
      clearTimeout(timer)
      removeEventListener('site-ready', run)
    }
  }, [runKey, total, speed, startDelay])

  return (
    <Tag className={`type-text ${className}`}>
      <span className="sr-only">{full}</span>
      <span className="type-ghost" aria-hidden="true">{renderSegments(segments, total)}</span>
      <span className="type-live" aria-hidden="true">
        {renderSegments(segments, count)}
        {caret && count < total && <span className="type-caret" />}
      </span>
    </Tag>
  )
}
