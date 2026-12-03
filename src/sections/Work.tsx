import type { MouseEvent } from 'react'
import { PROJECTS } from '../data/portfolio'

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
  return (
    <section className="work" id="trabalhos" aria-labelledby="work-title">
      <div className="wrap">
        <header className="work__head">
          <h2 id="work-title">Trabalhos</h2>
          <p>
            Três modelos publicados, cada um com identidade própria. Os negócios são fictícios: abra e navegue como um
            cliente faria.
          </p>
        </header>

        <div className="work__grid">
          {PROJECTS.map((p, i) => (
            <article key={p.id} className={`work__item work__item--${i}`} onMouseMove={tilt} onMouseLeave={untilt}>
              <a className="work__visual" href={p.url} target="_blank" rel="noopener">
                <span className="sr-only">Abrir o modelo {p.name} em uma nova aba</span>
                <span className="work__desk">
                  <img src={p.image} alt="" loading="lazy" width={1600} height={1000} />
                </span>
                {i === 0 && (
                  <span className="work__phone">
                    <img src={p.phone} alt="" loading="lazy" width={585} height={1266} />
                  </span>
                )}
              </a>
              <div className="work__meta">
                <span>{p.category}</span>
                <h3>
                  <a href={p.url} target="_blank" rel="noopener">
                    {p.name}
                  </a>
                </h3>
                <em>{p.kind === 'modelo' ? 'Modelo · abrir ↗' : 'Abrir ↗'}</em>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
