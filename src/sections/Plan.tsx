import { Dobra } from '../components/Dobra'
import { CropMarks } from '../components/util'
import { PLAN_ITEMS, PRICE, WHATSAPP_URL } from '../data/site'

export function Plan() {
  return (
    <section className="plan" id="plano" data-mood="hide" aria-labelledby="plan-title">
      <div className="plan__inner">
        <div className="plan__intro">
          <h2 id="plan-title">Um plano. Tudo o que o seu negócio precisa para estar na internet.</h2>
          <p>
            Sem pacotes confusos nem letras miúdas. Você contrata uma página feita para o seu negócio, já publicada, com
            endereço próprio e espaço para atualizar.
          </p>
        </div>

        <article className="plan__sheet" aria-label="Plano Landing page personalizada">
          <CropMarks />
          <header className="plan__name">
            <span>Landing page</span>
            <span>personalizada</span>
          </header>

          <div className="plan__price" aria-label={`Preço: ${PRICE.full}`}>
            <span className="plan__cur" aria-hidden>
              R$
            </span>
            <span className="plan__int" aria-hidden>
              {PRICE.int}
            </span>
            <span className="plan__cents" aria-hidden>
              ,{PRICE.cents}
            </span>
            <span className="plan__sit" aria-hidden>
              <Dobra mood="proud" pose="cheer" still />
            </span>
          </div>

          <ul className="plan__list">
            {PLAN_ITEMS.map((it) => (
              <li key={it}>{it}</li>
            ))}
          </ul>

          <div className="plan__foot">
            <a className="btn btn--ink" href={WHATSAPP_URL} target="_blank" rel="noopener">
              Quero minha landing page
            </a>
            <span>Sem mensalidade. A conversa começa no WhatsApp.</span>
          </div>
        </article>
      </div>
    </section>
  )
}
