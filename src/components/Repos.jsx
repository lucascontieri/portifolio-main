import { useEffect, useState } from 'react'
import SpotlightCard from './SpotlightCard'
import Reveal from './Reveal'
import { profile } from '../data'

const KEY = 'gh-repos-v1'
const TTL = 10 * 60 * 1000 // cache de 10 min (evita rate limit da API do GitHub)
const COLORS = { Java: '#b07219', Dart: '#00B4AB', TypeScript: '#3178c6', JavaScript: '#f1e05a', HTML: '#e34c26', CSS: '#563d7c', Python: '#3572A5', 'C#': '#178600', Shell: '#89e051' }

// Gera um card para cada repositório público do GitHub (novos repos aparecem sozinhos)
export default function Repos({ exclude = [] }) {
  const [repos, setRepos] = useState(null)
  const [error, setError] = useState(false)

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

  if (error) return <p className="muted">Não foi possível carregar os repositórios agora. <a href={profile.github} target="_blank" rel="noreferrer">Abrir GitHub →</a></p>
  if (!repos) return <div className="grid">{[0, 1, 2].map((i) => <div key={i} className="spot skeleton" />)}</div>

  const shown = repos.filter((r) => !exclude.some((e) => r.name.toLowerCase().includes(e)))
  return (
    <div className="grid">
      {shown.map((r, i) => (
        <Reveal key={r.id} delay={(i % 3) * 100}>
          <SpotlightCard>
            <span className="tag">{r.language || 'Repositório'}</span>
            <h3>{r.name.replace(/[-_]/g, ' ')}</h3>
            <p>{r.description || 'Projeto open source no GitHub.'}</p>
            {r.topics?.length > 0 && <ul>{r.topics.slice(0, 5).map((t) => <li key={t}>{t}</li>)}</ul>}
            <div className="meta">
              {r.language && <span><i className="dot" style={{ background: COLORS[r.language] || '#888' }} />{r.language}</span>}
              <span>★ {r.stargazers_count}</span>
              <span>{new Date(r.pushed_at).toLocaleDateString('pt-BR', { month: 'short', year: 'numeric' })}</span>
            </div>
            <div className="actions">
              <a href={r.html_url} target="_blank" rel="noreferrer">Código →</a>
              {r.homepage && <a href={r.homepage} target="_blank" rel="noreferrer">Demo ↗</a>}
            </div>
          </SpotlightCard>
        </Reveal>
      ))}
    </div>
  )
}
