import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Dobra, type Mood, type Pose } from '../components/Dobra'
import { DemoSite } from '../components/DemoSite'
import { PROJECTS } from '../data/portfolio'
import { prefersReducedMotion } from '../components/util'

gsap.registerPlugin(ScrollTrigger)

const STEPS: { t: string; p: string; mood: Mood; pose: Pose }[] = [
  {
    t: 'Um bom negócio, espalhado pela internet.',
    p: 'Horário num story, preço numa conversa, endereço em lugar nenhum. O cliente pergunta, espera e, às vezes, desiste.',
    mood: 'think',
    pose: 'idle',
  },
  {
    t: 'Primeiro, encontrar o problema.',
    p: 'Tem informação demais e organização de menos. Antes de desenhar qualquer coisa, eu entendo o que o seu cliente precisa achar.',
    mood: 'wow',
    pose: 'lens',
  },
  {
    t: 'Cada informação no seu lugar.',
    p: 'Serviços, horários, fotos e contato entram numa ordem que faz sentido para quem está chegando agora.',
    mood: 'think',
    pose: 'hold',
  },
  {
    t: 'A identidade ganha forma.',
    p: 'Cores, letras e imagens saem do seu negócio, não de um modelo pronto que mil outros já usaram.',
    mood: 'happy',
    pose: 'hold',
  },
  {
    t: 'A página é montada.',
    p: 'Bloco por bloco, numa estrutura pensada para ser entendida em poucos segundos.',
    mood: 'neutral',
    pose: 'point',
  },
  {
    t: 'Vira uma apresentação profissional.',
    p: 'Com endereço próprio, informações claras e o botão de contato sempre à mão.',
    mood: 'wink',
    pose: 'point',
  },
  {
    t: 'Tudo em um só lugar.',
    p: 'No computador e no celular. O cliente entende o que você faz, confia e chama você.',
    mood: 'proud',
    pose: 'cheer',
  },
]

// Onde o Dobra está (em % da largura do palco) em cada etapa
const MASCOT_X = [-3, 14, 40, 62, -3, -3, -1]

// Para onde cada peça é "jogada" no início (frações do palco).
const CHAOS: Record<string, [number, number, number]> = {
  nav: [0.08, 0.1, -14],
  kicker: [0.86, 0.12, 18],
  title: [0.2, 0.82, -9],
  cta: [0.92, 0.55, 24],
  photo: [0.72, 0.84, 11],
  services: [0.06, 0.48, 8],
  hours: [0.5, 0.06, -6],
  map: [0.94, 0.88, -18],
  social: [0.42, 0.95, 5],
}

export function Transformation() {
  const root = useRef<HTMLElement>(null)
  const [step, setStep] = useState(0)
  const [isStatic, setStatic] = useState(false)
  const demo = PROJECTS.find((p) => p.id === 'navalha')!

  useEffect(() => setStatic(prefersReducedMotion()), [])

  useLayoutEffect(() => {
    if (prefersReducedMotion() || !root.current) return
    const el = root.current
    const ctx = gsap.context(() => {
      const canvas = el.querySelector<HTMLElement>('.tf__canvas')!
      const pieces = gsap.utils.toArray<HTMLElement>('[data-piece]', el)

      const offset = (p: HTMLElement, axis: 'x' | 'y') => {
        const c = canvas.getBoundingClientRect()
        // mede sem transform aplicado
        const prev = p.style.transform
        p.style.transform = 'none'
        const r = p.getBoundingClientRect()
        p.style.transform = prev
        const [fx, fy] = CHAOS[p.dataset.piece!] ?? [0.5, 0.5]
        if (axis === 'x') return c.left + fx * c.width - (r.left + r.width / 2)
        return c.top + fy * c.height - (r.top + r.height / 2)
      }

      const isMobile = window.matchMedia('(max-width: 760px)').matches
      const tl = gsap.timeline({
        defaults: { ease: 'power2.inOut' },
        scrollTrigger: {
          trigger: el.querySelector('.tf__pin'),
          start: 'top top',
          end: () => '+=' + (isMobile ? 2400 : 3000),
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const s = Math.min(6, Math.floor(self.progress * 7.02))
            setStep((old) => (old === s ? old : s))
          },
        },
      })

      // estado inicial: caos
      tl.set(el, { '--raw': 1 })
      tl.set(pieces, {
        x: (_i: number, p: HTMLElement) => offset(p, 'x'),
        y: (_i: number, p: HTMLElement) => offset(p, 'y'),
        rotation: (_i: number, p: HTMLElement) => CHAOS[p.dataset.piece!]?.[2] ?? 0,
        scale: isMobile ? 0.7 : 0.85,
      })
      tl.set('.tf__frame-line', { strokeDashoffset: 1 })
      tl.set(['.tf__frame-bg', '.tf__chrome', '.tf__guides', '.tf__swatches', '.tf__phone', '.tf__checks'], { autoAlpha: 0 })
      tl.set('.tf__phone', { yPercent: 30 })
      tl.set('.tf__address-text', { clipPath: 'inset(0 100% 0 0)' })

      // 0 → 1: o mascote entra
      tl.fromTo('.tf__mascot', { xPercent: 160, rotation: 10 }, { xPercent: 0, rotation: 0, duration: 1 })
      // 1 → 2: identifica o problema
      tl.to('.tf__mess', { scale: 1.08, duration: 0.35, stagger: 0.06, yoyo: true, repeat: 1, ease: 'sine.inOut' })
      tl.to('.tf__mess .tf__x', { autoAlpha: 1, scale: 1, duration: 0.3, stagger: 0.05 }, '<0.2')
      // 2 → 3: começa a organizar
      tl.to('.tf__mess', { autoAlpha: 0, scale: 0.4, x: (i) => (i % 2 ? 60 : -60), duration: 0.6, stagger: 0.04 }, '+=0.1')
      tl.to('.tf__guides', { autoAlpha: 1, duration: 0.4 }, '<')
      tl.to(
        pieces,
        {
          x: (_i: number, p: HTMLElement) => offset(p, 'x') * 0.32,
          y: (_i: number, p: HTMLElement) => offset(p, 'y') * 0.32,
          rotation: 0,
          scale: 0.92,
          duration: 1,
          stagger: 0.03,
        },
        '<0.1',
      )
      // 3 → 4: identidade visual
      tl.to('.tf__swatches', { autoAlpha: 1, duration: 0.25 })
      tl.from('.tf__swatches i', { scale: 0, duration: 0.3, stagger: 0.06, ease: 'back.out(2)' }, '<')
      tl.to(el, { '--raw': 0, duration: 0.8 }, '<0.2')
      tl.to('.tf__swatches', { autoAlpha: 0, y: -20, duration: 0.3 }, '+=0.2')
      // 4 → 5: a página é montada
      tl.to('.tf__frame-line', { strokeDashoffset: 0, duration: 0.8, ease: 'none' })
      tl.to('.tf__chrome', { autoAlpha: 1, duration: 0.3 }, '<0.4')
      tl.to(pieces, { x: 0, y: 0, scale: 1, duration: 0.9, stagger: 0.04 }, '<')
      tl.to('.tf__frame-bg', { autoAlpha: 1, duration: 0.4 }, '<0.4')
      tl.to('.tf__guides', { autoAlpha: 0, duration: 0.4 }, '<')
      // 5 → 6: acabamento + endereço próprio
      tl.to('.tf__address-text', { clipPath: 'inset(0 0% 0 0)', duration: 0.7, ease: 'steps(18)' })
      tl.to('.tf__browser', { '--lift': 1, duration: 0.5 }, '<')
      tl.to('.tf__browser [data-piece="cta"]', { scale: 1.08, duration: 0.25, yoyo: true, repeat: 1 }, '<0.2')
      // 6 → fim: versão celular + checklist
      tl.to('.tf__phone', { autoAlpha: 1, yPercent: 0, duration: 0.8, ease: 'power3.out' }, '+=0.2')
      tl.to('.tf__checks', { autoAlpha: 1, duration: 0.3 }, '<0.3')
      tl.from('.tf__checks li', { x: -16, autoAlpha: 0, stagger: 0.08, duration: 0.3 }, '<')
      tl.to({}, { duration: 0.6 })
    }, el)
    return () => ctx.revert()
  }, [])

  const s = STEPS[step]
  const prev = useRef(0)
  const dir = step >= prev.current ? 1 : -1
  useEffect(() => {
    prev.current = step
  }, [step])

  return (
    <section
      className={`tf ${isStatic ? 'tf--static' : ''}`}
      id="transformacao"
      ref={root}
      data-mood="hide"
      aria-labelledby="tf-title"
    >
      <div className="tf__pin">
        <div className="tf__caption">
          <h2 id="tf-title" className="tf__eyebrow">
            Como nasce uma página
          </h2>
          <ol className="tf__steps">
            {STEPS.map((st, i) => (
              <li key={st.t} className={i === step ? 'is-on' : i < step ? 'is-past' : ''} aria-current={i === step}>
                <span className="tf__num">{i === 0 ? 'Antes' : `${i}/6`}</span>
                <strong>{st.t}</strong>
                <p>{st.p}</p>
              </li>
            ))}
          </ol>
          <div className="tf__meter" aria-hidden>
            {STEPS.map((_, i) => (
              <i key={i} className={i <= step ? 'on' : ''} />
            ))}
          </div>
          <p className="tf__note">Negócio fictício, criado para demonstração.</p>
        </div>

        <div className="tf__canvas" aria-hidden>
          <div className="tf__guides">
            {Array.from({ length: 12 }).map((_, i) => (
              <i key={i} />
            ))}
          </div>

          {/* bagunça inicial */}
          <div className="tf__mess tf__bubble tf__bubble--a">
            vocês abrem sábado?<span className="tf__x">sem resposta</span>
          </div>
          <div className="tf__mess tf__bubble tf__bubble--b">
            qual o endereço??<span className="tf__x">sem resposta</span>
          </div>
          <div className="tf__mess tf__bubble tf__bubble--c">
            quanto custa o corte?<span className="tf__x">sem resposta</span>
          </div>
          <div className="tf__mess tf__note-paper tf__note-paper--a">horário só nos stories</div>
          <div className="tf__mess tf__note-paper tf__note-paper--b">preço? chama no direct</div>
          <div className="tf__mess tf__card">
            <b>NAVALHA</b>
            <span>cartão amassado</span>
          </div>

          <div className="tf__swatches">
            <i style={{ background: demo.theme!.bg }} />
            <i style={{ background: demo.theme!.accent }} />
            <i style={{ background: demo.theme!.soft }} />
            <i style={{ background: demo.theme!.ink }} />
            <span>Aa</span>
          </div>

          <div className="tf__browser">
            <svg className="tf__frame" viewBox="0 0 100 100" preserveAspectRatio="none">
              <rect
                className="tf__frame-line"
                x="0.5"
                y="0.5"
                width="99"
                height="99"
                rx="1.5"
                pathLength={1}
              />
            </svg>
            <div className="tf__frame-bg" />
            <div className="tf__chrome">
              <i />
              <i />
              <i />
              <span className="tf__address">
                <span className="tf__address-text">navalhaecia.com.br</span>
              </span>
            </div>
            <div className="tf__body">
              <DemoSite project={demo} pieces />
            </div>
          </div>

          <div className="tf__phone">
            <div className="tf__phone-screen">
              <DemoSite project={demo} device="phone" />
            </div>
          </div>

          <ul className="tf__checks">
            <li>Serviços e preços</li>
            <li>Horários e endereço</li>
            <li>Fotos do negócio</li>
            <li>WhatsApp em um toque</li>
          </ul>

          <div className="tf__mascot" style={{ left: `${MASCOT_X[step]}%`, '--wd': dir } as CSSProperties}>
            <Dobra mood={s.mood} pose={s.pose} still walk />
          </div>
        </div>
      </div>
    </section>
  )
}
