import { useEffect, useRef, useState } from 'react'
import type { SceneHandle } from '../three/PageScene'
import { prefersReducedMotion } from '../components/util'

const STEPS = [
  { n: '01', t: 'Hoje, suas informações estão espalhadas entre stories, conversas e cartões.' },
  { n: '02', t: 'Eu organizo, desenho e construo cada parte com o que o seu negócio tem de único.' },
  { n: '03', t: 'O resultado: uma página só sua, com endereço próprio, pronta para ser encontrada.' },
]

export function Hero() {
  const root = useRef<HTMLElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const [step, setStep] = useState(0)
  const [webgl, setWebgl] = useState(true)

  useEffect(() => {
    const el = root.current
    const cv = canvas.current
    if (!el || !cv) return
    const still = prefersReducedMotion()
    let scene: SceneHandle | null = null
    let dead = false
    let raf = 0

    const read = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const span = Math.max(1, r.height - window.innerHeight)
      const p = Math.min(1, Math.max(0, -r.top / span))
      el.style.setProperty('--p', p.toFixed(4))
      setStep(p < 0.3 ? 0 : p < 0.68 ? 1 : 2)
      scene?.setProgress(p * 1.08)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read)
    }
    const onMove = (e: PointerEvent) => scene?.setPointer((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1)

    import('../three/PageScene')
      .then(({ createPageScene }) => {
        if (dead) return
        try {
          scene = createPageScene(cv, { still })
          read()
        } catch {
          setWebgl(false)
        }
      })
      .catch(() => setWebgl(false))

    // pausa a renderização quando a abertura sai da tela
    const io = new IntersectionObserver(([e]) => scene?.setActive(e.isIntersecting))
    io.observe(el)
    window.addEventListener('scroll', onScroll, { passive: true })
    if (!still) window.addEventListener('pointermove', onMove, { passive: true })
    read()
    return () => {
      dead = true
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('pointermove', onMove)
      scene?.destroy()
    }
  }, [])

  return (
    <section className={`hero ${webgl ? '' : 'hero--flat'}`} id="inicio" ref={root} aria-labelledby="hero-title">
      <div className="hero__sticky">
        <canvas className="hero__canvas" ref={canvas} aria-hidden />
        <div className="hero__flat" aria-hidden>
          <svg viewBox="0 0 480 300">
            <rect x="1" y="1" width="478" height="298" rx="8" fill="#d5d8da" />
            <rect x="16" y="14" width="448" height="24" rx="4" fill="#1b1d1c" />
            <rect x="24" y="70" width="210" height="28" rx="3" fill="#0b0c0b" />
            <rect x="24" y="106" width="150" height="28" rx="3" fill="#0b0c0b" />
            <rect x="24" y="166" width="96" height="24" rx="12" fill="#3be37f" />
            <rect x="266" y="56" width="178" height="126" rx="5" fill="#101312" />
            <circle cx="410" cy="88" r="13" fill="#3be37f" />
            <rect x="16" y="214" width="136" height="62" rx="4" fill="#1b1d1c" />
            <rect x="172" y="214" width="136" height="62" rx="4" fill="#1b1d1c" />
            <rect x="328" y="214" width="136" height="62" rx="4" fill="#1b1d1c" />
          </svg>
        </div>

        <div className="hero__copy">
          <h1 className="hero__title" id="hero-title">
            Seu próximo cliente já está <span className="hero__chrome">procurando</span>
            <span className="hero__dot">.</span>
          </h1>
          <p className="hero__sub">
            Landing pages sob medida para pequenos negócios, profissionais autônomos e empresas locais que querem ser
            encontrados e escolhidos na internet.
          </p>
        </div>

        <ol className="hero__steps" aria-label="Como um negócio ganha sua página">
          {STEPS.map((s, i) => (
            <li key={s.n} className={i === step ? 'is-on' : i < step ? 'is-past' : ''}>
              <span>{s.n}</span>
              <p>{s.t}</p>
            </li>
          ))}
        </ol>

        <div className="hero__progress" aria-hidden>
          <i />
        </div>
        <span className="hero__hint" aria-hidden>
          Role para montar
        </span>
      </div>
    </section>
  )
}
