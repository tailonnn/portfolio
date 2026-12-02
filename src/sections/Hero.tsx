import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Dobra } from '../components/Dobra'
import { CropMarks, prefersReducedMotion } from '../components/util'

const QUERIES = [
  'barbearia perto de mim',
  'manicure aberta no sábado',
  'design de sobrancelha no centro',
  'salão de beleza com horário hoje',
  'eletricista de confiança',
]

function useTyping() {
  const [text, setText] = useState(QUERIES[0])
  useEffect(() => {
    if (prefersReducedMotion()) return
    let q = 0
    let i = QUERIES[0].length
    let dir = -1
    let wait = 40
    const id = window.setInterval(() => {
      if (wait > 0) return void wait--
      const word = QUERIES[q]
      i += dir
      if (dir < 0 && i <= 0) {
        dir = 1
        q = (q + 1) % QUERIES.length
        i = 0
      } else if (dir > 0 && i >= QUERIES[q].length) {
        dir = -1
        wait = 40
      }
      setText((dir > 0 ? QUERIES[q] : word).slice(0, Math.max(0, i)))
    }, 55)
    return () => window.clearInterval(id)
  }, [])
  return text
}

export function Hero() {
  const query = useTyping()
  const stage = useRef<HTMLDivElement>(null)

  return (
    <section className="hero" id="inicio" data-mood="hero">
      <CropMarks />
      <div className="hero__inner">
        <h1 className="hero__title">
          <span className="hero__line">Seu próximo</span>
          <span className="hero__line">cliente já está</span>
          <span className="hero__line hero__line--last">
            <span className="hero__chrome">procurando</span>
            <span className="hero__dot">.</span>
            <svg className="hero__scribble" viewBox="0 0 600 40" preserveAspectRatio="none" aria-hidden>
              <path d="M4 26 C90 14 180 30 270 20 S450 10 596 22" />
              <path d="M40 34 C160 26 300 36 420 28" />
            </svg>
          </span>
        </h1>

        <div className="hero__stage" ref={stage} aria-hidden>
          <div className="hero__world">
            <div className="hero__floor" />
            <div className="frag frag--search" style={{ '--z': 120 } as CSSProperties}>
              <svg viewBox="0 0 24 24" width="18" height="18">
                <circle cx="10" cy="10" r="6.5" fill="none" stroke="currentColor" strokeWidth="2.4" />
                <path d="M15 15 L21 21" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
              </svg>
              <span className="frag__query">{query}</span>
              <span className="frag__caret" />
            </div>
            <div className="frag frag--hours" style={{ '--z': 60 } as CSSProperties}>
              <b>Aberto hoje</b>
              <span>até 19h</span>
            </div>
            <div className="frag frag--pin" style={{ '--z': 30 } as CSSProperties}>
              <svg viewBox="0 0 40 52" width="34">
                <path d="M20 50 C20 50 2 30 2 19 A18 18 0 0 1 38 19 C38 30 20 50 20 50 Z" fill="var(--tang)" />
                <circle cx="20" cy="19" r="7" fill="var(--paper)" />
              </svg>
            </div>
            <div className="frag frag--photo" style={{ '--z': 90 } as CSSProperties}>
              <span />
              <span />
              <span />
            </div>
            <div className="frag frag--btn" style={{ '--z': 150 } as CSSProperties}>
              Chamar no WhatsApp
            </div>
            <div className="frag frag--sheet" style={{ '--z': -40 } as CSSProperties}>
              <i />
              <i />
              <i />
              <i />
            </div>
            <div className="hero__mascot" style={{ '--z': 80 } as CSSProperties}>
              <Dobra mood="neutral" pose="lens" />
            </div>
          </div>
        </div>

        <div className="hero__copy">
          <p className="hero__sub">
            Eu crio landing pages personalizadas para negócios que querem ser encontrados, conhecidos e escolhidos na
            internet. Uma página só sua, com a cara do seu negócio e o caminho mais curto até o seu WhatsApp.
          </p>
          <div className="hero__ctas">
            <a className="btn btn--tang" href="#plano">
              Quero meu site
            </a>
            <a className="btn btn--ghost" href="#transformacao">
              Conheça meu trabalho
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
