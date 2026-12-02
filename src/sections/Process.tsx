import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Dobra } from '../components/Dobra'
import { prefersReducedMotion } from '../components/util'

gsap.registerPlugin(ScrollTrigger)

const STEPS = [
  {
    n: '01',
    t: 'Você apresenta seu negócio',
    p: 'Você entra em contato e compartilha informações, fotos, serviços e os detalhes importantes da sua empresa.',
  },
  {
    n: '02',
    t: 'Eu desenvolvo sua landing page',
    p: 'Com base no que você me enviou, desenvolvo uma página personalizada para apresentar o seu negócio.',
  },
  {
    n: '03',
    t: 'Você confere o resultado',
    p: 'Você visualiza a página e solicita os ajustes previstos no plano.',
  },
  {
    n: '04',
    t: 'Seu negócio ganha presença digital',
    p: 'Depois da conclusão e da publicação, sua empresa passa a contar com uma página profissional e domínio personalizado.',
  },
]

// A folha que evolui a cada etapa
function Sheet({ stage }: { stage: number }) {
  return (
    <svg viewBox="0 0 160 130" className="pr__sheet" aria-hidden>
      {stage === 3 && <rect x="6" y="6" width="148" height="118" rx="6" fill="var(--ink)" />}
      {stage === 3 && (
        <>
          <circle cx="20" cy="18" r="3" fill="var(--tang)" />
          <circle cx="30" cy="18" r="3" fill="var(--paper)" />
          <rect x="42" y="13" width="100" height="10" rx="5" fill="var(--cobalt)" />
        </>
      )}
      <g transform={stage === 3 ? 'translate(16 30) scale(.82)' : 'translate(20 8)'}>
        <path d="M0 0 H92 L120 28 V112 H0 Z" fill="var(--paper)" stroke="var(--ink)" strokeWidth="3" />
        <path d="M92 0 V28 H120" fill="var(--tang-deep)" stroke="var(--ink)" strokeWidth="3" />
        {stage === 0 && (
          <>
            <rect x="12" y="20" width="34" height="28" fill="none" stroke="var(--ink)" strokeWidth="2" strokeDasharray="4 4" />
            <path d="M58 26 H84 M58 38 H78 M12 64 H96 M12 76 H70 M12 88 H88" stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" opacity=".35" />
          </>
        )}
        {stage >= 1 && (
          <>
            <rect x="12" y="16" width="96" height="30" fill="var(--cobalt)" />
            <rect x="12" y="54" width="44" height="40" fill="var(--tang)" />
            <path d="M64 58 H104 M64 70 H96 M64 82 H100" stroke="var(--ink)" strokeWidth="3.5" strokeLinecap="round" />
          </>
        )}
        {stage >= 2 && (
          <g>
            <circle cx="100" cy="98" r="14" fill="var(--tang)" stroke="var(--ink)" strokeWidth="3" />
            <path d="M93 98 L98 103 L108 92" stroke="var(--ink)" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}
      </g>
    </svg>
  )
}

export function Process() {
  const root = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    if (!root.current || prefersReducedMotion()) return
    const el = root.current
    const ctx = gsap.context(() => {
      const path = el.querySelector<SVGPathElement>('.pr__path')
      const rider = el.querySelector<HTMLElement>('.pr__rider')
      if (!path || !rider) return
      const clip = el.querySelector<SVGRectElement>('.pr__clip rect')!
      const len = () => path.getTotalLength()
      const st = { p: 0 }
      gsap.to(st, {
        p: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: el.querySelector('.pr__track'),
          start: 'top 65%',
          end: 'bottom 70%',
          scrub: 0.5,
          invalidateOnRefresh: true,
        },
        onUpdate: () => {
          const L = len()
          const pt = path.getPointAtLength(L * st.p)
          const svg = path.ownerSVGElement!
          const vb = svg.viewBox.baseVal
          const r = svg.getBoundingClientRect()
          const base = (el.querySelector('.pr__track') as HTMLElement).getBoundingClientRect()
          const x = ((pt.x - vb.x) / vb.width) * r.width + (r.left - base.left)
          const y = ((pt.y - vb.y) / vb.height) * r.height + (r.top - base.top)
          clip.setAttribute('height', String(pt.y + 2))
          rider.style.transform = `translate(${x}px, ${y}px)`
          rider.style.opacity = '1'
        },
      })
      gsap.utils.toArray<HTMLElement>('.pr__step', el).forEach((s) => {
        ScrollTrigger.create({
          trigger: s,
          start: 'top 62%',
          onToggle: (self) => s.classList.toggle('is-on', self.isActive || self.progress > 0),
          end: 'max',
        })
      })
    }, el)
    return () => ctx.revert()
  }, [])

  return (
    <section className="pr" id="como-funciona" data-mood="hide" ref={root} aria-labelledby="pr-title">
      <div className="pr__head">
        <h2 id="pr-title">Como funciona</h2>
        <p>Quatro etapas, do primeiro “oi” à página no ar.</p>
      </div>
      <div className="pr__track">
        <svg className="pr__line" viewBox="0 0 100 400" preserveAspectRatio="none" aria-hidden>
          <path
            className="pr__path pr__path--ghost"
            d="M50 0 C50 40 43 60 43 100 S57 160 57 200 S43 260 43 300 S50 360 50 400"
          />
          <defs>
            <clipPath id="pr-clip" className="pr__clip">
              <rect x="-10" y="-10" width="120" height="420" />
            </clipPath>
          </defs>
          <path className="pr__path" clipPath="url(#pr-clip)" d="M50 0 C50 40 43 60 43 100 S57 160 57 200 S43 260 43 300 S50 360 50 400" />
        </svg>
        <div className="pr__rider" aria-hidden>
          <Dobra mood="happy" pose="idle" still walk />
        </div>
        <ol className="pr__steps">
          {STEPS.map((s, i) => (
            <li key={s.n} className={`pr__step pr__step--${i % 2 ? 'r' : 'l'}`}>
              <Sheet stage={i} />
              <div className="pr__text">
                <span className="pr__n">{s.n}</span>
                <h3>{s.t}</h3>
                <p>{s.p}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
