import { FEATURES, INCLUDED } from '../data/site'

const REASONS = [
  {
    t: 'Ser encontrado',
    p: 'Quem procura um serviço costuma pesquisar antes de decidir. Um site apresenta o seu negócio de forma organizada e pode contribuir para sua presença nas buscas.',
  },
  {
    t: 'Parecer tão bom quanto é',
    p: 'Uma página bem construída transmite cuidado e credibilidade, e coloca você um passo à frente de quem depende só das redes sociais.',
  },
  {
    t: 'Tudo em um só lugar',
    p: 'Serviços, fotos, endereço, horários e contato reunidos numa página que trabalha por você mesmo enquanto você está atendendo.',
  },
]

export function Service() {
  return (
    <section className="svc" id="servico" aria-labelledby="svc-title">
      <div className="wrap">
        <div className="svc__intro">
          <h2 id="svc-title" className="svc__title">
            Rede social é vitrine.
            <br />
            Site é endereço.
          </h2>
          <div className="svc__about">
            <p>
              Sou Tailon Felippe Vieira. Crio landing pages personalizadas para negócios que ainda não têm uma presença
              própria na internet, ou que merecem uma melhor.
            </p>
            <p>
              Cada página começa pelo que o seu negócio tem de único: a identidade, os serviços, o jeito de atender. Nada
              de modelo pronto com outro nome em cima.
            </p>
            <svg className="svc__sign" viewBox="0 0 220 50" aria-hidden>
              <path d="M4 34 C24 10 40 44 62 26 S96 8 112 30 S150 44 170 22 S204 18 216 30" />
            </svg>
          </div>
        </div>

        <ol className="svc__reasons">
          {REASONS.map((r, i) => (
            <li key={r.t}>
              <span className="svc__idx">0{i + 1}</span>
              <h3>{r.t}</h3>
              <p>{r.p}</p>
            </li>
          ))}
        </ol>

        <div className="svc__build">
          <h3 className="svc__label">O que a sua página pode reunir</h3>
          <ul className="svc__features">
            {FEATURES.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <dl className="svc__included">
            {INCLUDED.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
