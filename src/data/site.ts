// ---------------------------------------------------------------
// Configuração central do site. Edite aqui sem mexer no layout.
// ---------------------------------------------------------------

/** Número com DDI e DDD, só dígitos. */
export const WHATSAPP_URL = 'https://wa.me/5547991477267'

/** URL completa do Instagram. Se for null, o link não aparece. */
export const INSTAGRAM_URL: string | null = 'https://www.instagram.com/voxsite.com.br/'

export const NAV = [
  { href: '#servico', label: 'Serviço' },
  { href: '#trabalhos', label: 'Trabalhos' },
  { href: '#processo', label: 'Processo' },
  { href: '#perguntas', label: 'Perguntas' },
]

/** O que toda página pode reunir */
export const FEATURES = [
  'Nome e identidade',
  'Apresentação do negócio',
  'Serviços',
  'Fotos',
  'Diferenciais',
  'Avaliações, quando fornecidas',
  'Localização',
  'Horários',
  'Botões de contato',
  'WhatsApp',
  'Redes sociais',
  'Domínio próprio',
]

/** O que acompanha cada projeto */
export const INCLUDED: [string, string][] = [
  ['Hospedagem', 'por 1 ano, sem você se preocupar com servidor'],
  ['Domínio', 'no seu nome, registrado pelo Registro.br quando aplicável'],
  ['Alterações', '2 ajustes inclusos ao longo do primeiro ano'],
]

export const FAQ: { q: string; a: string }[] = [
  {
    q: 'O que é uma landing page?',
    a: 'É uma página única, feita para apresentar o seu negócio de forma direta: quem você é, o que oferece, onde está e como falar com você. O cliente encontra tudo rolando uma só página.',
  },
  {
    q: 'Quanto custa?',
    a: 'Cada projeto é orçado de acordo com o que o seu negócio precisa apresentar. Me chame no fim desta página, conte um pouco sobre o seu negócio e eu te envio um orçamento sem compromisso.',
  },
  {
    q: 'O que vem junto com a página?',
    a: 'Além da página personalizada, o projeto inclui hospedagem por 1 ano, domínio personalizado no seu nome (registrado pelo Registro.br, quando aplicável) e 2 alterações durante o primeiro ano.',
  },
  {
    q: 'Preciso fornecer fotos e informações?',
    a: 'Sim. A página é construída com o que é seu de verdade: nome, serviços, fotos, horários, endereço e redes sociais. Se tiver dúvida sobre o que enviar, eu te oriento.',
  },
  {
    q: 'Funciona bem no celular?',
    a: 'Sim. A maior parte dos clientes vai abrir o seu site pelo celular, então essa versão é desenhada com o mesmo cuidado que a do computador.',
  },
  {
    q: 'Meu site vai aparecer no Google?',
    a: 'A página é construída com boas práticas para que buscadores consigam ler o seu conteúdo, e um site próprio pode contribuir para sua presença nos resultados. Ninguém pode garantir posição, então eu não prometo primeiro lugar.',
  },
  {
    q: 'Quanto tempo leva?',
    a: 'Depende principalmente de quando eu recebo as informações e fotos do seu negócio. O prazo é combinado com você logo no começo da conversa.',
  },
]
