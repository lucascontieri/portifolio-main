import { LuServer, LuCloud, LuLayoutGrid, LuCodeXml, LuSmartphone, LuBadgeCheck } from 'react-icons/lu'
import { SiDocker, SiGit } from 'react-icons/si'
import { profile } from '../data'
import { useI18n } from '../i18n'
import SplitText from './SplitText'
import Reveal from './Reveal'

const ICONS = {
  server: { Icon: LuServer, color: '#d4ff3f' },
  cloud: { Icon: LuCloud, color: '#8fb8ff' },
  docker: { Icon: SiDocker, color: '#2496ed' },
  layout: { Icon: LuLayoutGrid, color: '#f0a6ca' },
  code: { Icon: LuCodeXml, color: '#f7df1e' },
  mobile: { Icon: LuSmartphone, color: '#54c5f8' },
  git: { Icon: SiGit, color: '#f05032' },
}

// Licenças e certificações: destaque das principais + link para o LinkedIn
export default function Certifications() {
  const { c } = useI18n()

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

      <div className="cert-grid">
        {c.certifications.map((cert, i) => {
          const { Icon, color } = ICONS[cert.icon] || { Icon: LuBadgeCheck, color: '#d4ff3f' }
          return (
            <Reveal key={cert.title} delay={(i % 3) * 90}>
              <a
                className="cert"
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                style={{ '--brand': color }}
              >
                <span className="cert-icon"><Icon aria-hidden="true" /></span>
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
