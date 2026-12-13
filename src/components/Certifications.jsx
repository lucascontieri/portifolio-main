import { useState } from 'react'
import { profile } from '../data'
import { useI18n } from '../i18n'
import SplitText from './SplitText'
import Reveal from './Reveal'
import BrandLogo from './BrandLogo'

const COLORS = {
  server: '#d4ff3f',
  cloud: '#8fb8ff',
  docker: '#2496ed',
  layout: '#f0a6ca',
  code: '#f7df1e',
  mobile: '#54c5f8',
  git: '#f05032',
}

// Licenças e certificações: destaque das principais + link para o LinkedIn
export default function Certifications() {
  const { c } = useI18n()
  const [category, setCategory] = useState('all')
  const categories = [...new Set(c.certifications.map((cert) => cert.category))]
  const visibleCertifications = category === 'all'
    ? c.certifications
    : c.certifications.filter((cert) => cert.category === category)

  return (
    <section id="certificacoes" className="sec certs">
      <div className="cert-head">
        <SplitText text={c.sections.certifications} className="h2" />
        <span className="cert-total">
          <b>{profile.certifications}</b>
          <small>{c.cert.total}</small>
        </span>
      </div>

      <Reveal>
        <p className="cert-sub">{c.cert.sub}</p>
      </Reveal>

      <div className="cert-filters" role="group" aria-label={c.cert.filtersLabel}>
        <button type="button" className={category === 'all' ? 'is-active' : ''} aria-pressed={category === 'all'} onClick={() => setCategory('all')}>
          {c.cert.filterAll}
        </button>
        {categories.map((item) => (
          <button key={item} type="button" className={category === item ? 'is-active' : ''} aria-pressed={category === item} onClick={() => setCategory(item)}>
            {item}
          </button>
        ))}
        <span className="cert-filter-count" aria-live="polite">{visibleCertifications.length}</span>
      </div>

      <div className="cert-grid">
        {visibleCertifications.map((cert, i) => {
          const color = COLORS[cert.icon] || '#d4ff3f'
          return (
            <Reveal key={cert.title} delay={(i % 3) * 90}>
              <a
                className="cert"
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                style={{ '--brand': color }}
              >
                <span className="cert-icon"><BrandLogo name={cert.issuer} className="cert-brand" /></span>
                <span className="cert-body">
                  <span className="cert-issuer">{cert.issuer}</span>
                  <h3>{cert.title}</h3>
                  <span className="cert-meta">{cert.category} · {c.cert.meta}</span>
                </span>
                <span className="cert-arrow" aria-hidden="true">↗</span>
              </a>
            </Reveal>
          )
        })}
      </div>

      <Reveal delay={120}>
        <a className="cert-more" href={profile.linkedin} target="_blank" rel="noreferrer">
          {c.cert.all(profile.certifications)}
        </a>
      </Reveal>
    </section>
  )
}
