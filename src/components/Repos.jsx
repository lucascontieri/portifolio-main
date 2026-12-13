import { useEffect, useRef, useState } from 'react'
import SpotlightCard from './SpotlightCard'
import Reveal from './Reveal'
import TechIcon from './TechIcon'
import { useI18n } from '../i18n'
import { resolveTech } from '../techIcons'
import { profile } from '../data'

const KEY = 'gh-repos-v1'
const TTL = 10 * 60 * 1000 // cache de 10 min (evita rate limit da API do GitHub)
const INITIAL_LIMIT = 6
const COLORS = { Java: '#b07219', Dart: '#00B4AB', TypeScript: '#3178c6', JavaScript: '#f1e05a', HTML: '#e34c26', CSS: '#563d7c', Python: '#3572A5', 'C#': '#178600', Shell: '#89e051' }

// Tecnologias conhecidas de repositórios sem tópicos no GitHub
const TECH_HINTS = {
  'portifolio-main': ['JavaScript', 'HTML5', 'CSS'],
  'portifolio-gsap': ['HTML5', 'CSS', 'JavaScript'],
  'portifolio-inicial': ['HTML5', 'CSS', 'JavaScript'],
}

// Preview do projeto: screenshot de capa e o próprio site rodando ao vivo no card.
// O iframe é renderizado em 1440x900 e reduzido por escala, então o site aparece
// em layout desktop, sem barras de rolagem dentro do card.
function LivePreview({ homepage, labels }) {
  const url = /^https?:\/\//i.test(homepage) ? homepage : `https://${homepage}`
  const [live, setLive] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [scale, setScale] = useState(0.23)
  const ref = useRef(null)
  const stageRef = useRef(null)
  let host = url
  try { host = new URL(url).host.replace(/^www\./, '') } catch {}

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setLive(true); io.disconnect() }
    }, { rootMargin: '300px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const el = stageRef.current
    if (!el) return
    const update = () => setScale(el.clientWidth / 1440)
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const shot = `https://s.wordpress.com/mshots/v1/${encodeURIComponent(url)}?w=1000&h=620`

  return (
    <div className="preview" ref={ref}>
      <div className="preview-bar">
        <i /><i /><i />
        <span className="preview-url">{host}</span>
        <span className="preview-badge"><b />{loaded ? labels.live : labels.demo}</span>
      </div>
      <div className="preview-stage" ref={stageRef}>
        <img
          className="preview-shot"
          src={shot}
          alt=""
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={(e) => { e.currentTarget.style.display = 'none' }}
        />
        {live && (
          <iframe
            className={`preview-frame ${loaded ? 'is-loaded' : ''}`}
            src={url}
            title={labels.previewTitle(host)}
            loading="lazy"
            tabIndex={-1}
            scrolling="no"
            sandbox="allow-scripts allow-same-origin allow-forms"
            referrerPolicy="no-referrer"
            onLoad={() => setLoaded(true)}
            style={{ transform: `scale(${scale})` }}
          />
        )}
        <a className="preview-open" href={url} target="_blank" rel="noreferrer" aria-label={labels.previewOpen(host)} />
      </div>
    </div>
  )
}

// Gera um card para cada repositório público do GitHub (novos repos aparecem sozinhos)
export default function Repos({ exclude = [] }) {
  const { c, lang } = useI18n()
  const [repos, setRepos] = useState(null)
  const [error, setError] = useState(false)
  const [filter, setFilter] = useState('featured')
  const [expanded, setExpanded] = useState(false)

  useEffect(() => {
    try {
      const c = JSON.parse(sessionStorage.getItem(KEY))
      if (c && Date.now() - c.t < TTL) { setRepos(c.d); return }
    } catch {}
    fetch(`https://api.github.com/users/${profile.githubUser}/repos?per_page=100&sort=updated`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => {
        const list = d
          .filter((r) => !r.fork && r.name.toLowerCase() !== profile.githubUser.toLowerCase())
          .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at))
        sessionStorage.setItem(KEY, JSON.stringify({ t: Date.now(), d: list }))
        setRepos(list)
      })
      .catch(() => setError(true))
  }, [])

  if (error) return <p className="muted">{c.repos.error} <a href={profile.github} target="_blank" rel="noreferrer">{c.repos.openGithub}</a></p>
  if (!repos) return <div className="grid">{[0, 1, 2].map((i) => <div key={i} className="spot skeleton" />)}</div>

  // Prioriza repositórios com homepage configurada para destacar demos navegáveis.
  const available = repos
    .filter((r) => !exclude.some((e) => r.name.toLowerCase().includes(e)))
    .sort((a, b) => Number(Boolean(b.homepage)) - Number(Boolean(a.homepage)) || new Date(b.pushed_at) - new Date(a.pushed_at))
  const languages = [...new Set(available.map((r) => r.language).filter(Boolean))].sort((a, b) => a.localeCompare(b))
  const filtered = filter === 'live'
    ? available.filter((r) => Boolean(r.homepage))
    : filter === 'featured'
      ? available
      : available.filter((r) => r.language === filter)
  const shown = expanded ? filtered : filtered.slice(0, INITIAL_LIMIT)

  const selectFilter = (value) => {
    setFilter(value)
    setExpanded(false)
  }

  return (
    <div className="repos-browser">
      <div className="repo-filters" role="group" aria-label={c.repos.filtersLabel}>
        <button type="button" className={filter === 'featured' ? 'is-active' : ''} aria-pressed={filter === 'featured'} onClick={() => selectFilter('featured')}>
          {c.repos.featured}
        </button>
        <button type="button" className={filter === 'live' ? 'is-active' : ''} aria-pressed={filter === 'live'} onClick={() => selectFilter('live')}>
          {c.repos.liveFilter}
        </button>
        {languages.map((language) => (
          <button key={language} type="button" className={filter === language ? 'is-active' : ''} aria-pressed={filter === language} onClick={() => selectFilter(language)}>
            {language}
          </button>
        ))}
      </div>
      <p className="repo-count" aria-live="polite">{c.repos.resultCount(filtered.length)}</p>
      <div className="grid">
        {shown.map((r, i) => {
          const candidates = [...(TECH_HINTS[r.name] || []), r.language, ...(r.topics || [])].filter(Boolean)
          const techs = []
          for (const t of candidates) {
            const tech = resolveTech(t)
            if (tech && !techs.some((x) => x.name === tech.name)) techs.push(tech)
          }
          return (
            <Reveal key={r.id} delay={(i % 3) * 100}>
              <SpotlightCard>
                {r.homepage && <LivePreview homepage={r.homepage} labels={c.repos} />}
                <span className="tag">{r.language || c.repos.repo}</span>
                <h3>{r.name.replace(/[-_]/g, ' ')}</h3>
                <p>{r.description || c.repos.fallback}</p>
                {techs.length > 0 && (
                  <ul className="tech-row">
                    {techs.map((t) => <li key={t.name}><TechIcon name={t.name} /></li>)}
                  </ul>
                )}
                <div className="meta">
                  {r.language && <span><i className="dot" style={{ background: COLORS[r.language] || '#888' }} />{r.language}</span>}
                  <span>★ {r.stargazers_count}</span>
                  <span>{new Date(r.pushed_at).toLocaleDateString(lang === 'pt' ? 'pt-BR' : 'en-US', { month: 'short', year: 'numeric' })}</span>
                </div>
                <div className="actions">
                  <a href={r.html_url} target="_blank" rel="noreferrer">{c.repos.repoLink}</a>
                  {r.homepage && <a href={r.homepage} target="_blank" rel="noreferrer">{c.repos.demoLink}</a>}
                </div>
              </SpotlightCard>
            </Reveal>
          )
        })}
      </div>
      {filtered.length > INITIAL_LIMIT && (
        <button className="repo-expand" type="button" onClick={() => setExpanded((value) => !value)}>
          {expanded ? c.repos.showLess : c.repos.showMore}
          <span aria-hidden="true">{expanded ? '−' : '+'}</span>
        </button>
      )}
    </div>
  )
}
