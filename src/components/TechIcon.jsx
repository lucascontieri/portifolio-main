import { resolveTech } from '../techIcons'

// Chip de tecnologia: ícone SVG colorido com tooltip e nome acessível.
// Se não houver ícone para o nome, mantém um chip de texto.
export default function TechIcon({ name, label = false, className = '' }) {
  const tech = resolveTech(name)

  if (!tech) {
    return <span className={`tech-text ${className}`.trim()}>{name}</span>
  }

  const { Icon, img, color } = tech
  return (
    <span
      className={`tech-chip ${className}`.trim()}
      role="img"
      aria-label={name}
      title={name}
      style={{ '--brand': color }}
    >
      {img
        ? <img src={img} alt="" loading="lazy" draggable="false" />
        : <Icon aria-hidden="true" focusable="false" />}
      {label && <span className="tech-chip-name">{name}</span>}
    </span>
  )
}
