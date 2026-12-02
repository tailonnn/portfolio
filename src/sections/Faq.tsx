import { useId, useState } from 'react'
import { Dobra, type Mood } from '../components/Dobra'
import { FAQ, WHATSAPP_URL } from '../data/site'

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  const [hover, setHover] = useState<number | null>(null)
  const uid = useId()

  const mood: Mood = hover !== null && hover !== open ? 'think' : open !== null ? 'happy' : 'neutral'

  return (
    <section className="faq" id="perguntas" data-mood="hide" aria-labelledby="faq-title">
      <div className="faq__inner">
        <aside className="faq__side">
          <h2 id="faq-title">Perguntas frequentes</h2>
          <div className={`faq__mascot faq__mascot--${mood}`}>
            <Dobra mood={mood} pose={open !== null ? 'point' : 'idle'} />
            <p className="faq__bubble" aria-live="polite">
              {open !== null ? `Pergunta ${open + 1} de ${FAQ.length}` : 'Escolha uma pergunta'}
            </p>
          </div>
          <p className="faq__more">
            Não achou sua dúvida? <a href={WHATSAPP_URL} target="_blank" rel="noopener">Pergunte direto no WhatsApp.</a>
          </p>
        </aside>

        <div className="faq__list">
          {FAQ.map((f, i) => {
            const isOpen = open === i
            return (
              <div
                key={f.q}
                className={`faq__item ${isOpen ? 'is-open' : ''}`}
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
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
