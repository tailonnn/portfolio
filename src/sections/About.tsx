export function About() {
  return (
    <section className="about" id="quem-sou" data-mood="wave" aria-labelledby="about-title">
      <div className="about__inner">
        <h2 className="about__name" id="about-title">
          <span className="sr-only">Quem sou: </span>
          <span className="about__n1">Tailon</span>
          <span className="about__n2">Felippe</span>
          <span className="about__n3">
            Vieira
            <svg className="about__sign" viewBox="0 0 300 60" aria-hidden>
              <path d="M6 44 C40 20 70 52 104 34 S170 14 200 36 S262 48 294 22" />
            </svg>
          </span>
        </h2>

        <div className="about__text">
          <p className="about__lead">
            Sou Tailon Felippe Vieira e crio landing pages para negócios que querem uma presença profissional na
            internet.
          </p>
          <div className="about__cols">
            <p>
              Meu trabalho é pegar a identidade de cada empresa, o jeito de atender, as cores, os serviços, as fotos, e
              transformar tudo isso em uma experiência digital personalizada, moderna e funcional.
            </p>
            <p>
              Por isso, cada site que eu desenvolvo começa pelo que o seu negócio tem de único: valoriza a marca,
              destaca os diferenciais e encurta a distância entre você e quem está procurando pelo seu serviço.
            </p>
          </div>
          <blockquote className="about__quote">
            Todo negócio, independentemente do tamanho, merece ser apresentado com qualidade.
          </blockquote>
        </div>
      </div>
    </section>
  )
}
