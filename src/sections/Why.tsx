import { useEffect, useRef, useState } from 'react'

const ARGS = [
  {
    t: 'Seu negócio precisa ser encontrado.',
    p: 'Quando alguém procura por um serviço, é comum pesquisar na internet antes de decidir. Um site profissional apresenta sua empresa e seus serviços de forma organizada e pode contribuir para sua presença nos resultados de busca.',
  },
  {
    t: 'Você pode se destacar da concorrência.',
    p: 'Muitos pequenos negócios ainda dependem só das redes sociais. Enquanto outros mostram o básico, você apresenta serviços, diferenciais, fotos, avaliações e formas de contato em uma experiência completa, e chega numa posição mais profissional.',
  },
  {
    t: 'Sua empresa merece uma apresentação à altura.',
    p: 'Um site bem desenvolvido transmite cuidado, organização e credibilidade. Seu negócio passa a ser apresentado de maneira consistente, com identidade visual própria.',
  },
  {
    t: 'Seu cliente encontra tudo em um só lugar.',
    p: 'Serviços, fotos, localização, horários, avaliações e informações importantes reunidos numa única página. Menos perguntas repetidas, menos procura em lugares diferentes.',
  },
  {
    t: 'Ele trabalha mesmo quando você está atendendo.',
    p: 'O site continua apresentando sua empresa, seus serviços e seus canais de contato o dia todo. Enquanto você está ocupado, o visitante conhece o seu negócio e descobre como falar com você.',
  },
  {
    t: 'Rede social é vitrine. Site é endereço.',
    p: 'Instagram e outras redes são ótimas para divulgar. Mas um site próprio oferece uma apresentação mais organizada, com domínio personalizado e mais controle sobre como a sua marca aparece.',
  },
]

function Glyph({ i }: { i: number }) {
  const s = { stroke: 'currentColor', strokeWidth: 3, fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' } as const
  const T = 'var(--tang)'
  switch (i) {
    case 0:
      return (
        <svg viewBox="0 0 200 160" aria-hidden>
          <rect x="20" y="24" width="160" height="30" rx="15" {...s} />
          <circle cx="40" cy="39" r="7" {...s} />
          <path d="M45 44 L51 50" {...s} />
          <path d="M62 39 H130" {...s} strokeDasharray="2 7" />
          <rect x="20" y="70" width="160" height="22" rx="4" fill={T} />
          <path d="M20 106 H150 M20 124 H120 M20 142 H140" {...s} opacity=".4" />
        </svg>
      )
    case 1:
      return (
        <svg viewBox="0 0 200 160" aria-hidden>
          {[0, 1, 2, 3, 4].map((k) => (
            <rect
              key={k}
              x={24 + k * 32}
              y={k === 2 ? 30 : 92}
              width="24"
              height={k === 2 ? 110 : 48}
              rx="3"
              fill={k === 2 ? T : 'none'}
              stroke={k === 2 ? 'none' : 'currentColor'}
              strokeWidth="3"
              opacity={k === 2 ? 1 : 0.45}
            />
          ))}
          <path d="M14 140 H186" {...s} />
        </svg>
      )
    case 2:
      return (
        <svg viewBox="0 0 200 160" aria-hidden>
          <path d="M60 18 H122 L146 42 V146 H60 Z" {...s} />
          <path d="M122 18 V42 H146" {...s} />
          <rect x="74" y="56" width="58" height="26" fill={T} />
          <path d="M74 98 H130 M74 112 H118 M74 126 H126" {...s} opacity=".5" />
          <path d="M30 10 V30 M20 20 H40 M170 140 V160 M160 150 H180" {...s} />
        </svg>
      )
    case 3:
      return (
        <svg viewBox="0 0 200 160" aria-hidden>
          {[
            [20, 20],
            [160, 24],
            [24, 128],
            [164, 124],
            [94, 10],
          ].map(([x, y], k) => (
            <g key={k}>
              <rect x={x} y={y} width="18" height="18" {...s} opacity=".5" />
              <path d={`M${x + 9} ${y + 9} L100 80`} {...s} strokeDasharray="3 6" opacity=".5" />
            </g>
          ))}
          <rect x="70" y="52" width="60" height="58" rx="4" fill={T} />
          <path d="M82 70 H118 M82 82 H108 M82 94 H114" stroke="var(--ink)" strokeWidth="4" strokeLinecap="round" />
        </svg>
      )
    case 4:
      return (
        <svg viewBox="0 0 200 160" aria-hidden>
          <path d="M150 40 A26 26 0 1 1 122 14 A20 20 0 0 0 150 40 Z" fill={T} />
          <rect x="30" y="60" width="96" height="84" rx="4" {...s} />
          <path d="M44 80 H110 M44 94 H96" {...s} opacity=".5" />
          <rect x="44" y="110" width="50" height="18" rx="9" fill={T} />
          <path d="M162 92 l4 -8 l4 8 M168 120 l3 -6 l3 6" {...s} opacity=".6" />
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 200 160" aria-hidden>
          <rect x="22" y="26" width="58" height="108" rx="12" {...s} opacity=".5" />
          <rect x="32" y="44" width="38" height="38" {...s} opacity=".5" />
          <rect x="96" y="20" width="88" height="120" rx="4" fill="none" stroke={T} strokeWidth="4" />
          <path d="M96 38 H184" stroke={T} strokeWidth="4" />
          <path d="M108 30 H150" stroke={T} strokeWidth="3" strokeLinecap="round" />
          <rect x="108" y="52" width="64" height="28" fill={T} />
          <path d="M108 96 H170 M108 110 H156" {...s} opacity=".5" />
        </svg>
      )
  }
}

export function Why() {
  const [active, setActive] = useState(0)
  const list = useRef<HTMLOListElement>(null)

  useEffect(() => {
    const items = list.current?.querySelectorAll('li')
    if (!items) return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i))
        })
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    items.forEach((li) => io.observe(li))
    return () => io.disconnect()
  }, [])

  return (
    <section className="why" id="por-que" data-mood="think" aria-labelledby="why-title">
      <div className="why__inner">
        <div className="why__side">
          <h2 className="why__title" id="why-title">
            Por que seu negócio precisa de um site?
          </h2>
          <div className="why__figure" aria-hidden>
            {ARGS.map((_, i) => (
              <div key={i} className={`why__glyph ${i === active ? 'is-on' : ''}`}>
                <Glyph i={i} />
              </div>
            ))}
          </div>
        </div>
        <ol className="why__list" ref={list}>
          {ARGS.map((a, i) => (
            <li key={a.t} data-i={i} className={i === active ? 'is-on' : ''}>
              <div className="why__mini" aria-hidden>
                <Glyph i={i} />
              </div>
              <h3>{a.t}</h3>
              <p>{a.p}</p>
            </li>
          ))}
        </ol>
      </div>
      <p className="why__close">
        Se o seu cliente está procurando por um negócio como o seu, por que deixar que ele encontre primeiro o seu{' '}
        <span className="why__circle">
          concorrente?
          <svg viewBox="0 0 400 140" preserveAspectRatio="none" aria-hidden>
            <path d="M210 12 C90 6 14 30 12 70 C10 116 120 132 220 128 C330 124 392 100 388 62 C384 22 300 4 170 16" />
          </svg>
        </span>
      </p>
    </section>
  )
}
