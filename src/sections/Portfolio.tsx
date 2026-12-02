import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { DemoSite } from '../components/DemoSite'
import { Dobra } from '../components/Dobra'
import { PROJECTS, type Project } from '../data/portfolio'
import { WHATSAPP_URL } from '../data/site'

function tilt(e: MouseEvent<HTMLElement>) {
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  el.style.setProperty('--tx', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3))
  el.style.setProperty('--ty', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3))
}
function untilt(e: MouseEvent<HTMLElement>) {
  e.currentTarget.style.setProperty('--tx', '0')
  e.currentTarget.style.setProperty('--ty', '0')
}

function Piece({ p, onOpen }: { p: Project; onOpen: (p: Project) => void }) {
  if (p.kind === 'slot')
    return (
      <article className={`pf__item pf__item--${p.size} pf__slot`}>
        <div className="pf__slot-box">
          <Dobra mood="wink" pose="point" />
        </div>
        <div className="pf__meta">
          <span className="pf__cat">{p.category}</span>
          <h3>{p.name}</h3>
          <a className="pf__link" href={WHATSAPP_URL} target="_blank" rel="noopener">
            Reservar este espaço
          </a>
        </div>
      </article>
    )

  return (
    <article className={`pf__item pf__item--${p.size}`} onMouseMove={tilt} onMouseLeave={untilt}>
      <div className="pf__visual">
        {p.kind === 'demo' && <span className="pf__stamp">Demonstração</span>}
        {p.image ? (
          <img src={p.image} alt={`Página de ${p.name}`} loading="lazy" />
        ) : (
          <>
            <div className="pf__desk">
              <div className="pf__scroll">
                <DemoSite project={p} />
              </div>
            </div>
            <div className="pf__phone">
              <DemoSite project={p} device="phone" />
            </div>
          </>
        )}
      </div>
      <div className="pf__meta">
        <span className="pf__cat">{p.category}</span>
        <h3>{p.name}</h3>
        <p>{p.blurb}</p>
        {p.kind === 'real' && p.url ? (
          <a className="pf__link" href={p.url} target="_blank" rel="noopener">
            Ver projeto
          </a>
        ) : (
          <button className="pf__link" onClick={() => onOpen(p)}>
            Ver projeto
          </button>
        )}
      </div>
    </article>
  )
}

export function Portfolio() {
  const [open, setOpen] = useState<Project | null>(null)
  const dlg = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = dlg.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])

  return (
    <section className="pf" id="portfolio" data-mood="wink" aria-labelledby="pf-title">
      <div className="pf__head">
        <h2 id="pf-title">
          Portfólio
          <span>Galeria de experiências</span>
        </h2>
        <p>
          Cada negócio pede uma página diferente. Barbearias, salões de beleza, manicures, profissionais de cílios e
          sobrancelhas, pequenos negócios e prestadores de serviço. Os projetos abaixo são demonstrações criadas para
          mostrar o estilo do trabalho; os próximos espaços estão reservados para projetos reais.
        </p>
      </div>
      <div className="pf__grid">
        {PROJECTS.map((p) => (
          <Piece key={p.id} p={p} onOpen={setOpen} />
        ))}
      </div>

      <dialog className="pf__dialog" ref={dlg} onClose={() => setOpen(null)} aria-label={open ? `Projeto ${open.name}` : 'Projeto'}>
        {open && (
          <div className="pf__dialog-inner">
            <header>
              <div>
                <span className="pf__cat">{open.category} · demonstração</span>
                <h3>{open.name}</h3>
              </div>
              <button className="pf__close" onClick={() => setOpen(null)} aria-label="Fechar">
                Fechar
              </button>
            </header>
            <div className="pf__dialog-body">
              <div className="pf__dialog-desk">
                <DemoSite project={open} />
              </div>
              <div className="pf__dialog-phone">
                <DemoSite project={open} device="phone" />
              </div>
            </div>
            <p className="pf__dialog-note">
              Negócio fictício, criado para demonstrar o estilo do trabalho. Quer uma página assim para o seu negócio?{' '}
              <a href={WHATSAPP_URL} target="_blank" rel="noopener">
                Fale comigo no WhatsApp
              </a>
              .
            </p>
          </div>
        )}
      </dialog>
    </section>
  )
}
