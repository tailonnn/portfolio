import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { DemoSite } from '../components/DemoSite'
import { PROJECTS, type Project } from '../data/portfolio'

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

export function Work() {
  const [open, setOpen] = useState<Project | null>(null)
  const dlg = useRef<HTMLDialogElement>(null)
  const items = PROJECTS.filter((p) => p.kind !== 'slot')

  useEffect(() => {
    const d = dlg.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])

  return (
    <section className="work" id="trabalhos" aria-labelledby="work-title">
      <div className="wrap">
        <header className="work__head">
          <h2 id="work-title">Trabalhos</h2>
          <p>
            Três demonstrações de estilo, para negócios fictícios. Cada uma nasce de uma identidade diferente: a próxima
            pode ser a do seu negócio.
          </p>
        </header>

        <div className="work__grid">
          {items.map((p, i) => (
            <article key={p.id} className={`work__item work__item--${i}`} onMouseMove={tilt} onMouseLeave={untilt}>
              <button className="work__visual" onClick={() => (p.kind === 'real' && p.url ? window.open(p.url) : setOpen(p))}>
                <span className="sr-only">Ver projeto {p.name}</span>
                {p.image ? (
                  <img src={p.image} alt="" loading="lazy" />
                ) : (
                  <>
                    <span className="work__desk">
                      <DemoSite project={p} />
                    </span>
                    {i === 0 && (
                      <span className="work__phone">
                        <DemoSite project={p} device="phone" />
                      </span>
                    )}
                  </>
                )}
              </button>
              <div className="work__meta">
                <span>{p.category}</span>
                <h3>{p.name}</h3>
                {p.kind === 'demo' && <em>Demonstração</em>}
              </div>
            </article>
          ))}
        </div>
      </div>

      <dialog className="work__dialog" ref={dlg} onClose={() => setOpen(null)} aria-label={open ? `Projeto ${open.name}` : 'Projeto'}>
        {open && (
          <div className="work__dialog-inner">
            <header>
              <div>
                <span>{open.category} · demonstração</span>
                <h3>{open.name}</h3>
              </div>
              <button onClick={() => setOpen(null)}>Fechar</button>
            </header>
            <div className="work__dialog-body">
              <div className="work__dialog-desk">
                <DemoSite project={open} />
              </div>
              <div className="work__dialog-phone">
                <DemoSite project={open} device="phone" />
              </div>
            </div>
            <p>{open.blurb} Negócio fictício, criado para demonstrar o estilo do trabalho.</p>
          </div>
        )}
      </dialog>
    </section>
  )
}
