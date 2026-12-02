import type { CSSProperties } from 'react'

const STEPS = [
  { t: 'Você apresenta seu negócio', p: 'Conversamos e você me envia informações, fotos, serviços e o que for importante.' },
  { t: 'Eu desenvolvo a página', p: 'Com o material em mãos, construo uma página personalizada para o seu negócio.' },
  { t: 'Você confere', p: 'Você vê o resultado e pede os ajustes combinados antes da publicação.' },
  { t: 'Seu negócio no ar', p: 'A página é publicada com domínio personalizado, pronta para ser encontrada.' },
]

export function Process() {
  return (
    <section className="proc" id="processo" aria-labelledby="proc-title">
      <div className="wrap">
        <h2 id="proc-title" className="proc__title">
          Do primeiro contato à página no ar.
        </h2>
        <ol className="proc__steps">
          {STEPS.map((s, i) => (
            <li key={s.t} style={{ '--i': i } as CSSProperties}>
              <span className="proc__n">0{i + 1}</span>
              <h3>{s.t}</h3>
              <p>{s.p}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
