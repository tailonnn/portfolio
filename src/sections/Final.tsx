import { Dobra } from '../components/Dobra'
import { CropMarks } from '../components/util'
import { INSTAGRAM_URL, NAV, WHATSAPP_URL } from '../data/site'

export function Final() {
  return (
    <>
      <section className="final" id="contato" data-mood="hide" aria-labelledby="final-title">
        <CropMarks />
        <div className="final__inner">
          <h2 id="final-title" className="final__title">
            Seu negócio já tem uma história. Agora ela ganha um endereço.
          </h2>
          <div className="final__scene" aria-hidden>
            <div className="final__blocks">
              {Array.from({ length: 12 }).map((_, i) => (
                <i key={i} />
              ))}
            </div>
            <div className="final__page">
              <div className="final__chrome">
                <i />
                <i />
                <i />
                <span>seunegocio.com.br</span>
              </div>
              <div className="final__page-body">
                <b />
                <span />
                <span />
                <em />
              </div>
            </div>
            <div className="final__mascot">
              <Dobra mood="proud" pose="cheer" />
            </div>
          </div>
          <div className="final__cta">
            <p>
              Você já conheceu o processo, o plano e o que entra na sua página. O próximo passo é uma conversa no
              WhatsApp sobre o seu negócio.
            </p>
            <a className="btn btn--tang btn--big" href={WHATSAPP_URL} target="_blank" rel="noopener">
              Vamos criar seu site
            </a>
          </div>
        </div>
      </section>

      <footer className="foot">
        <div className="foot__inner">
          <div className="foot__brand">
            <span className="foot__mark" aria-hidden>
              <Dobra mood="wink" pose="idle" still />
            </span>
            <div>
              <strong>Tailon Felippe Vieira</strong>
              <span>Criação de landing pages para negócios</span>
            </div>
          </div>
          <nav className="foot__nav" aria-label="Rodapé">
            {NAV.map((n) => (
              <a key={n.href} href={n.href}>
                {n.label}
              </a>
            ))}
          </nav>
          <div className="foot__contact">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener">
              WhatsApp
            </a>
            {INSTAGRAM_URL && (
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener">
                Instagram
              </a>
            )}
          </div>
          <p className="foot__copy">© {new Date().getFullYear()} Tailon Felippe Vieira. Todos os direitos reservados.</p>
        </div>
      </footer>
    </>
  )
}
