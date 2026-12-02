import type { CSSProperties } from 'react'
import type { Project } from '../data/portfolio'

// Uma landing page de demonstração, desenhada em HTML/CSS.
// Escala pelo tamanho do container (unidades cqi), então serve
// tanto para miniaturas quanto para a visualização ampliada.

type Props = {
  project: Project
  device?: 'desktop' | 'phone'
  /** liga os atributos data-piece usados pela narrativa de transformação */
  pieces?: boolean
  /** mostra a faixa reservada para avaliações */
  reviews?: boolean
}

export function Motif({ id, accent, ink, soft }: { id: string; accent: string; ink: string; soft: string }) {
  if (id === 'navalha')
    return (
      <svg viewBox="0 0 200 160" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <rect width="200" height="160" fill={soft} />
        <defs>
          <clipPath id="pole">
            <rect x="80" y="18" width="40" height="124" rx="20" />
          </clipPath>
        </defs>
        <rect x="74" y="10" width="52" height="10" rx="4" fill={accent} />
        <rect x="74" y="140" width="52" height="10" rx="4" fill={accent} />
        <g clipPath="url(#pole)">
          <rect x="80" y="18" width="40" height="124" fill={ink} />
          {Array.from({ length: 9 }).map((_, i) => (
            <path key={i} d={`M60 ${i * 20} L140 ${i * 20 - 40} L140 ${i * 20 - 28} L60 ${i * 20 + 12} Z`} fill={accent} />
          ))}
        </g>
        <circle cx="160" cy="40" r="18" fill="none" stroke={accent} strokeWidth="3" />
        <path d="M24 120 L52 92 M30 126 L58 98" stroke={ink} strokeWidth="4" strokeLinecap="round" opacity=".6" />
      </svg>
    )
  if (id === 'olhar')
    return (
      <svg viewBox="0 0 200 160" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <rect width="200" height="160" fill={soft} />
        <circle cx="150" cy="38" r="46" fill={accent} opacity=".25" />
        <path d="M30 92 Q100 30 170 92 Q100 140 30 92 Z" fill="#fff" />
        <circle cx="100" cy="90" r="24" fill={ink} />
        <circle cx="108" cy="82" r="6" fill="#fff" />
        <path d="M30 92 Q100 30 170 92" fill="none" stroke={ink} strokeWidth="5" />
        {Array.from({ length: 11 }).map((_, i) => {
          const t = i / 10
          const x = 40 + t * 120
          const y = 92 - Math.sin(t * Math.PI) * 30
          return <path key={i} d={`M${x} ${y} l${(t - 0.5) * 14} -16`} stroke={ink} strokeWidth="3" strokeLinecap="round" />
        })}
      </svg>
    )
  if (id === 'esmalte')
    return (
      <svg viewBox="0 0 200 160" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <rect width="200" height="160" fill={soft} />
        {['#D14B6C', '#F2A541', '#8E6CCF', '#3E8E7E', '#E7E1D8'].map((c, i) => (
          <g key={c} transform={`translate(${30 + i * 34} ${46 + (i % 2) * 18})`}>
            <rect x="-11" y="-30" width="22" height="20" rx="3" fill={ink} />
            <rect x="-15" y="-12" width="30" height="58" rx="10" fill={c} />
            <rect x="-9" y="-4" width="5" height="34" rx="2.5" fill="#fff" opacity=".45" />
          </g>
        ))}
      </svg>
    )
  return null
}

export function DemoSite({ project: p, device = 'desktop', pieces = false, reviews = false }: Props) {
  const t = p.theme!
  const d = (name: string) => (pieces ? { 'data-piece': name } : {})
  const style = {
    '--d-bg': t.bg,
    '--d-ink': t.ink,
    '--d-accent': t.accent,
    '--d-soft': t.soft,
    '--d-display': t.display,
  } as CSSProperties
  return (
    <div className={`demo-wrap demo-wrap--${device}`}>
      <div className={`demo demo--${device}`} style={style}>
        <header className="demo__nav" {...d('nav')}>
          <span className="demo__logo">{p.name}</span>
          {device === 'desktop' && (
            <span className="demo__links">
              <i>Serviços</i>
              <i>Sobre</i>
              <i>Contato</i>
            </span>
          )}
          <span className="demo__pill">WhatsApp</span>
        </header>
        <div className="demo__hero">
          <div className="demo__hero-text">
            <p className="demo__kicker" {...d('kicker')}>{p.category}</p>
            <h4 className="demo__title" {...d('title')}>{p.tagline}</h4>
            <span className="demo__cta" {...d('cta')}>Agendar pelo WhatsApp</span>
          </div>
          <div className="demo__photo" {...d('photo')}>
            <Motif id={p.id} accent={t.accent} ink={t.ink} soft={t.soft} />
          </div>
        </div>
        <div className="demo__grid">
          <div className="demo__services" {...d('services')}>
            <b>Serviços</b>
            {p.services?.map(([s, v]) => (
              <span key={s}>
                {s}
                <em>{v}</em>
              </span>
            ))}
          </div>
          <div className="demo__info" {...d('hours')}>
            <b>Horários</b>
            <span>{p.hours}</span>
            <b>Onde</b>
            <span>{p.place}</span>
          </div>
          <div className="demo__map" {...d('map')}>
            <svg viewBox="0 0 100 70" preserveAspectRatio="xMidYMid slice" aria-hidden>
              <rect width="100" height="70" fill={t.soft} />
              <path d="M0 22 H100 M0 50 H100 M30 0 V70 M72 0 V70" stroke={t.bg} strokeWidth="5" />
              <path d="M0 64 L100 6" stroke={t.bg} strokeWidth="3" />
              <path d="M52 20 a9 9 0 1 1 0.1 0 Z M52 46 L44 30 H60 Z" fill={t.accent} />
              <circle cx="52" cy="28" r="3.4" fill={t.bg} />
            </svg>
          </div>
        </div>
        {reviews && (
          <div className="demo__reviews">
            <span aria-hidden>☆☆☆☆☆</span>
            <span>Avaliações enviadas por você aparecem aqui</span>
          </div>
        )}
        <footer className="demo__foot" {...d('social')}>
          <span>Instagram</span>
          <span>WhatsApp</span>
          <span>{p.id === 'navalha' ? 'navalhaecia.com.br' : p.id === 'olhar' ? 'studioolhar.com.br' : 'atelieesmalte.com.br'}</span>
        </footer>
      </div>
    </div>
  )
}
