import { useId, useState } from 'react'
import { FAQ } from '../data/site'

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  const uid = useId()

  return (
    <section className="faq" id="perguntas" aria-labelledby="faq-title">
      <div className="faq__inner">
        <div className="faq__side">
          <h2 id="faq-title">Perguntas frequentes</h2>
          <p>O essencial antes de pedir o seu orçamento.</p>
        </div>

        <div className="faq__list">
          {FAQ.map((f, i) => {
            const isOpen = open === i
            return (
              <div
                key={f.q}
                className={`faq__item ${isOpen ? 'is-open' : ''}`}
              >
                <h3>
                  <button
                    id={`${uid}-q${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`${uid}-a${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                  >
                    <span className="faq__q">{f.q}</span>
                    <span className="faq__icon" aria-hidden />
                  </button>
                </h3>
                <div className="faq__a" id={`${uid}-a${i}`} role="region" aria-labelledby={`${uid}-q${i}`}>
                  <div>
                    <p>{f.a}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
