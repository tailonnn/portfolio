import { useCallback, useEffect, useRef, useState } from 'react'
import { DemoSite } from '../components/DemoSite'
import { PROJECTS } from '../data/portfolio'

type Item = { label: string; sel: string; side: 'l' | 'r' }

const ITEMS: Item[] = [
  { label: 'Nome e identidade da empresa', sel: '.demo__logo', side: 'l' },
  { label: 'Diferenciais', sel: '.demo__kicker', side: 'l' },
  { label: 'Apresentação do negócio', sel: '.demo__title', side: 'l' },
  { label: 'Botões de contato', sel: '.demo__cta', side: 'l' },
  { label: 'Serviços oferecidos', sel: '.demo__services', side: 'l' },
  { label: 'Avaliações de clientes, quando fornecidas', sel: '.demo__reviews', side: 'l' },
  { label: 'Domínio personalizado', sel: '.svc__address', side: 'r' },
  { label: 'Integração com WhatsApp', sel: '.demo__pill', side: 'r' },
  { label: 'Fotos e imagens', sel: '.demo__photo', side: 'r' },
  { label: 'Horários de atendimento', sel: '.demo__info', side: 'r' },
  { label: 'Informações de localização', sel: '.demo__map', side: 'r' },
  { label: 'Links para redes sociais', sel: '.demo__foot', side: 'r' },
]

type Geo = { lines: string[]; dots: { x: number; y: number }[] }

export function Services() {
  const wrap = useRef<HTMLDivElement>(null)
  const [geo, setGeo] = useState<Geo>({ lines: [], dots: [] })
  const [hl, setHl] = useState<number | null>(null)
  const demo = PROJECTS.find((p) => p.id === 'olhar')!

  const measure = useCallback(() => {
    const w = wrap.current
    if (!w) return
    const base = w.getBoundingClientRect()
    const mock = w.querySelector('.svc__mock')!.getBoundingClientRect()
    const wide = window.matchMedia('(min-width: 1000px)').matches
    const lines: string[] = []
    const dots: { x: number; y: number }[] = []
    ITEMS.forEach((it, i) => {
      const a = w.querySelector(it.sel)?.getBoundingClientRect()
      const lab = w.querySelector(`[data-lab="${i}"]`)?.getBoundingClientRect()
      if (!a) return
      // ponto de ancoragem: borda do elemento voltada para o rótulo
      const ax = (it.side === 'l' ? a.left + Math.min(14, a.width / 2) : a.right - Math.min(14, a.width / 2)) - base.left
      const ay = a.top + a.height / 2 - base.top
      dots.push({ x: ax, y: ay })
      if (!wide || !lab) return lines.push('')
      const lx = (it.side === 'l' ? lab.right + 10 : lab.left - 10) - base.left
      const ly = lab.top + lab.height / 2 - base.top
      const ex = (it.side === 'l' ? mock.left - 18 : mock.right + 18) - base.left
      lines.push(`M${lx} ${ly} H${ex} L${ax} ${ay}`)
    })
    setGeo({ lines, dots })
  }, [])

  useEffect(() => {
    measure()
    const ro = new ResizeObserver(measure)
    if (wrap.current) ro.observe(wrap.current)
    document.fonts?.ready.then(measure)
    return () => ro.disconnect()
  }, [measure])

  useEffect(() => {
    const w = wrap.current
    if (!w) return
    w.querySelectorAll('.is-hl').forEach((e) => e.classList.remove('is-hl'))
    if (hl !== null) w.querySelector(ITEMS[hl].sel)?.classList.add('is-hl')
  }, [hl])

  const label = (it: Item, i: number) => (
    <li
      key={it.label}
      data-lab={i}
      className={hl === i ? 'is-on' : ''}
      onMouseEnter={() => setHl(i)}
      onMouseLeave={() => setHl(null)}
      onFocus={() => setHl(i)}
      onBlur={() => setHl(null)}
      tabIndex={0}
    >
      <span className="svc__n">{i + 1}</span>
      {it.label}
    </li>
  )

  return (
    <section className="svc" id="o-que-eu-faco" data-mood="point" aria-labelledby="svc-title">
      <div className="svc__head">
        <h2 id="svc-title">O que eu desenvolvo</h2>
        <p>
          Uma landing page personalizada, montada a partir das características do seu negócio, dos seus serviços, da
          sua identidade visual e das informações que você me passa. O objetivo é simples: quem chega entende o que
          você faz e sabe como falar com você.
        </p>
      </div>

      <div className="svc__diagram" ref={wrap}>
        <ul className="svc__labels svc__labels--l">{ITEMS.map((it, i) => (it.side === 'l' ? label(it, i) : null))}</ul>

        <div className="svc__mock">
          <div className="svc__chrome">
            <i />
            <i />
            <i />
            <span className="svc__address">studioolhar.com.br</span>
          </div>
          <DemoSite project={demo} reviews />
        </div>

        <ul className="svc__labels svc__labels--r">{ITEMS.map((it, i) => (it.side === 'r' ? label(it, i) : null))}</ul>

        <svg className="svc__lines" aria-hidden>
          {geo.lines.map((d, i) => d && <path key={i} d={d} className={hl === i ? 'on' : ''} />)}
        </svg>
        <div className="svc__dots" aria-hidden>
          {geo.dots.map((p, i) => (
            <span
              key={i}
              className={hl === i ? 'on' : ''}
              style={{ left: p.x, top: p.y }}
              onMouseEnter={() => setHl(i)}
              onMouseLeave={() => setHl(null)}
            >
              {i + 1}
            </span>
          ))}
        </div>
      </div>
      <p className="svc__foot">Página demonstrativa de um negócio fictício.</p>
    </section>
  )
}
