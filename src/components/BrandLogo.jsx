import { useState } from 'react'

const BRANDS = [
  { match: 'contieri labs', mark: 'CL', src: '/organizations/contieri-labs.jpg' },
  { match: 'rede d’or', mark: "D'Or", domain: 'rededorsaoluiz.com.br' },
  { match: 'rede d\'or', mark: "D'Or", domain: 'rededorsaoluiz.com.br' },
  { match: 'acelera hub', mark: 'AH', src: '/organizations/acelera-hub.jpg' },
  { match: 'estapar', mark: 'E', domain: 'estapar.com.br' },
  { match: 'cnb', mark: 'SSVP', src: '/organizations/cnb-ssvp.jpg' },
  { match: 'sociedade são vicente', mark: 'SSVP', src: '/organizations/cnb-ssvp.jpg' },
  { match: 'sociedade sao vicente', mark: 'SSVP', src: '/organizations/cnb-ssvp.jpg' },
  { match: 'sao vicente', mark: 'SSVP', src: '/organizations/cnb-ssvp.jpg' },
  { match: 'exército brasileiro', mark: 'EB', domain: 'eb.mil.br' },
  { match: 'exercito brasileiro', mark: 'EB', domain: 'eb.mil.br' },
  { match: 'brazilian army', mark: 'EB', domain: 'eb.mil.br' },
  { match: 'energeia', mark: 'EN', src: '/organizations/energeia.jpg' },
  { match: 'fatec', mark: 'FATEC', src: '/organizations/fatec-guarulhos.jpg' },
  { match: 'etec', mark: 'ETEC', src: '/organizations/etec.jpg' },
  { match: 'alura', mark: 'A', domain: 'alura.com.br' },
  { match: 'dio', mark: 'DIO', domain: 'dio.me' },
]

function normalize(value) {
  return value.toLocaleLowerCase('pt-BR').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
}

export default function BrandLogo({ name, className = '' }) {
  const normalized = normalize(name)
  const brand = BRANDS.find(({ match }) => normalized.includes(normalize(match)))
  const [failed, setFailed] = useState(false)
  const src = brand?.src || (brand?.domain
    ? `https://www.google.com/s2/favicons?sz=128&domain=${brand.domain}`
    : null)

  return (
    <span className={`brand-logo ${className}`} aria-label={`Logo: ${name}`} title={name}>
      {src && !failed ? (
        <img src={src} alt="" loading="lazy" onError={() => setFailed(true)} />
      ) : (
        <span className="brand-logo-fallback" aria-hidden="true">{brand?.mark || name.slice(0, 2)}</span>
      )}
    </span>
  )
}
