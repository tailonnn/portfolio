import { Dobra } from '../components/Dobra'
import { INSTAGRAM_URL, WHATSAPP_URL } from '../data/site'
import logo from '../assets/voxsite-logo.png'

export function Contact() {
  return (
    <>
      <section className="contact" id="orcamento" aria-labelledby="contact-title">
        <div className="wrap contact__inner">
          <h2 id="contact-title" className="contact__title">
            Seu negócio já tem uma história. <span>Vamos dar um endereço a ela.</span>
          </h2>
          <div className="contact__action">
            <p>
              Me conte sobre o seu negócio e o que você quer apresentar. Eu respondo com um orçamento sob medida, sem
              compromisso.
            </p>
            <a className="contact__btn" href={WHATSAPP_URL} target="_blank" rel="noopener">
              <span>Peça seu orçamento</span>
              <small>pelo WhatsApp</small>
            </a>
          </div>
          <div className="contact__dobra" aria-hidden>
            <Dobra mood="happy" pose="wave" />
          </div>
        </div>
      </section>
      <footer className="foot">
        <div className="wrap foot__inner">
          <img className="foot__logo" src={logo} alt="Voxsite" width={105} height={20} />
          <span>Landing pages para negócios</span>
          {INSTAGRAM_URL && (
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener">
              Instagram
            </a>
          )}
          <a href="./privacidade.html">Política de privacidade</a>
          <span className="foot__copy">© {new Date().getFullYear()}</span>
        </div>
      </footer>
    </>
  )
}
