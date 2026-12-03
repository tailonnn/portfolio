import { useEffect, useRef, useState } from 'react'
import type { SceneHandle } from '../three/ShowcaseScene'
import { prefersReducedMotion } from '../components/util'
import plume from '../assets/hero/plume.webp'

const MODELOS = [
  { nome: 'Cedro Barbearia', url: 'https://tailonnn.github.io/previas/modelo-barbearia-cedro/' },
  { nome: 'Lumi Esmalteria', url: 'https://tailonnn.github.io/previas/modelo-unhas-lumi/' },
  { nome: 'Plume Lash Studio', url: 'https://tailonnn.github.io/previas/modelo-cilios-plume/' },
]

export function Hero() {
  const root = useRef<HTMLElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const [webgl, setWebgl] = useState(true)

  useEffect(() => {
    const el = root.current
    const cv = canvas.current
    if (!el || !cv) return
    const still = prefersReducedMotion()
    let scene: SceneHandle | null = null
    let dead = false
    let raf = 0

    // 0 com a abertura inteira na tela, 1 quando ela já saiu
    const read = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      scene?.setProgress(Math.min(1, Math.max(0, -r.top / Math.max(1, r.height))))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read)
    }
    const onMove = (e: PointerEvent) => scene?.setPointer((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1)

    import('../three/ShowcaseScene')
      .then(({ createShowcaseScene }) => {
        if (dead) return
        try {
          scene = createShowcaseScene(cv, { still })
          read()
        } catch {
          setWebgl(false)
        }
      })
      .catch(() => setWebgl(false))

    // pausa a renderização quando a abertura sai da tela
    const io = new IntersectionObserver(([e]) => scene?.setActive(e.isIntersecting))
    io.observe(el)
    if (!still) {
      window.addEventListener('scroll', onScroll, { passive: true })
      window.addEventListener('pointermove', onMove, { passive: true })
    }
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
      <div className="hero__copy">
        <h1 className="hero__title" id="hero-title">
          Seu próximo cliente está a um clique de <span className="hero__chrome">encontrar você</span>
          <span className="hero__dot">.</span>
        </h1>
        <p className="hero__sub">
          Landing pages feitas sob medida para pequenos negócios, profissionais autônomos e empresas locais, para destacar
          seu trabalho, conquistar confiança e transformar visitas em novos clientes.
        </p>
      </div>

      <div className="hero__stage">
        <canvas className="hero__canvas" ref={canvas} aria-hidden />
        <img className="hero__flat" src={plume} alt="" aria-hidden />
        <p className="hero__caption">
          <span>Modelos</span>
          {MODELOS.map((m, i) => (
            <span key={m.url} className="hero__model">
              {i > 0 && ' · '}
              <a href={m.url} target="_blank" rel="noopener">
                {m.nome}
              </a>
            </span>
          ))}
        </p>
      </div>
    </section>
  )
}
