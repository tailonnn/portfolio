// ---------------------------------------------------------------
// Configuração central do site. Edite aqui sem mexer no layout.
// ---------------------------------------------------------------

/** Troque SEUNUMERO pelo número com DDI e DDD, só dígitos. Ex.: 5534999999999 */
export const WHATSAPP_URL = 'https://wa.me/SEUNUMERO'

/** Quando tiver o Instagram, coloque a URL completa aqui. Enquanto for null, o link não aparece. */
export const INSTAGRAM_URL: string | null = null

export const PRICE = { int: '318', cents: '95', full: 'R$ 318,95' }

export const NAV = [
  { href: '#transformacao', label: 'Como nasce uma página' },
  { href: '#portfolio', label: 'Portfólio' },
  { href: '#plano', label: 'Plano' },
  { href: '#perguntas', label: 'Perguntas' },
]

export const PLAN_ITEMS = [
  'Landing page personalizada com os dados e imagens fornecidos por você',
  'Layout desenvolvido de acordo com as características do seu negócio',
  'Hospedagem por 1 ano',
  'Domínio personalizado no seu nome, registrado pelo Registro.br, quando aplicável',
  '2 alterações inclusas durante o período anual do plano',
]

export const FAQ: { q: string; a: string }[] = [
  {
    q: 'O que é uma landing page?',
    a: 'É uma página única, feita para apresentar o seu negócio de forma direta: quem você é, o que oferece, onde está e como falar com você. Em vez de várias telas e menus, o visitante encontra tudo rolando uma só página, até o botão de contato.',
  },
  {
    q: 'Por que meu negócio precisa de um site?',
    a: 'Porque muita gente pesquisa na internet antes de escolher um serviço. Um site próprio reúne suas informações de forma organizada, transmite profissionalismo e dá ao cliente um caminho simples até o seu contato, sem depender só do que cabe em um perfil de rede social.',
  },
  {
    q: 'O que está incluso no valor de R$ 318,95?',
    a: 'A landing page personalizada com os seus dados e imagens, um layout pensado para as características do seu negócio, hospedagem por 1 ano, domínio personalizado no seu nome (registrado pelo Registro.br, quando aplicável) e 2 alterações durante o período anual do plano.',
  },
  {
    q: 'Preciso pagar mensalidade?',
    a: 'O plano não tem mensalidade. O valor de R$ 318,95 já cobre a página, a hospedagem por 1 ano, o domínio e as 2 alterações previstas. O que acontece depois desse primeiro ano é conversado diretamente comigo, sem surpresas.',
  },
  {
    q: 'Como funciona o domínio personalizado?',
    a: 'O domínio é o endereço do seu site, como seunegocio.com.br. Ele é registrado em seu nome pelo Registro.br, o órgão responsável pelos endereços .com.br, quando aplicável. Assim, o endereço fica vinculado a você, e não a mim.',
  },
  {
    q: 'Preciso fornecer fotos e informações?',
    a: 'Sim. A página é construída com o que é seu de verdade: nome, serviços, fotos, horários, endereço, redes sociais e avaliações, se você tiver. Quanto mais completo for o material, mais fiel ao seu negócio fica o resultado. Se tiver dúvida sobre o que enviar, eu te oriento.',
  },
  {
    q: 'Posso solicitar alterações depois que o site estiver pronto?',
    a: 'Pode. O plano inclui 2 alterações durante o período anual, para você atualizar informações como serviços, horários ou fotos. Antes da publicação, você também confere o resultado e pede os ajustes previstos no plano.',
  },
  {
    q: 'Meu site poderá ser acessado pelo celular?',
    a: 'Sim. Cada página é desenhada para funcionar bem no celular, no tablet e no computador. Como boa parte dos clientes vai abrir o seu site pelo celular, essa versão recebe atenção especial, não é só uma adaptação.',
  },
  {
    q: 'O site aparecerá no Google?',
    a: 'A página é construída seguindo boas práticas para que mecanismos de busca consigam ler o seu conteúdo, e um site próprio pode contribuir para sua presença nos resultados. Ninguém pode garantir posição no Google, por isso eu não prometo primeiro lugar: o que eu garanto é uma página bem feita e bem estruturada.',
  },
  {
    q: 'Quanto tempo leva para meu site ficar pronto?',
    a: 'Depende principalmente de quando eu recebo as informações e fotos do seu negócio. O prazo é combinado com você logo no início da conversa, de acordo com o material e com o que a página vai apresentar.',
  },
]
