// ---------------------------------------------------------------
// PORTFÓLIO — para adicionar um trabalho, copie um item e edite.
//
// kind: 'demo'  → página demonstrativa (aparece com o selo "Demonstração")
// kind: 'real'  → projeto publicado de um cliente (use url e image)
// kind: 'slot'  → espaço reservado para um projeto futuro
//
// Para projetos reais: coloque a imagem em /public/portfolio/
// e informe image: '/portfolio/nome-da-imagem.webp'.
// ---------------------------------------------------------------

export type Theme = {
  bg: string
  ink: string
  accent: string
  soft: string
  display: string // família tipográfica do mockup
}

export type Project = {
  id: string
  kind: 'demo' | 'real' | 'slot'
  name: string
  category: string
  blurb: string
  url?: string
  image?: string
  theme?: Theme
  services?: [string, string][]
  hours?: string
  place?: string
  tagline?: string
  size: 'xl' | 'l' | 'm' | 's'
}

export const PROJECTS: Project[] = [
  {
    id: 'navalha',
    kind: 'demo',
    name: 'Navalha & Cia',
    category: 'Barbearia',
    blurb: 'Página escura, tipografia condensada e agenda à vista. O botão de WhatsApp acompanha a rolagem.',
    tagline: 'Corte, barba e conversa boa.',
    theme: { bg: '#141210', ink: '#F1EDE6', accent: '#E0B34A', soft: '#2A2622', display: "'Archivo', sans-serif" },
    services: [['Corte', 'R$ 45'], ['Barba', 'R$ 35'], ['Corte + barba', 'R$ 70']],
    hours: 'Ter a sáb · 9h às 19h',
    place: 'Rua Exemplo, 123 · Centro',
    size: 'xl',
  },
  {
    id: 'olhar',
    kind: 'demo',
    name: 'Studio Olhar',
    category: 'Cílios e sobrancelhas',
    blurb: 'Tons de pele, muito respiro e fotos em destaque para mostrar o detalhe do trabalho.',
    tagline: 'Cílios e sobrancelhas no seu tempo.',
    theme: { bg: '#F6E9E4', ink: '#3A1F1A', accent: '#B4533F', soft: '#EBD3CA', display: "'Archivo', sans-serif" },
    services: [['Design de sobrancelha', 'R$ 50'], ['Volume brasileiro', 'R$ 160'], ['Manutenção', 'R$ 90']],
    hours: 'Seg a sex · 10h às 20h',
    place: 'Atendimento com hora marcada',
    size: 'l',
  },
  {
    id: 'esmalte',
    kind: 'demo',
    name: 'Ateliê Esmalte',
    category: 'Manicure',
    blurb: 'Uma cartela de cores vira identidade visual. Serviços em lista curta e contato em um toque.',
    tagline: 'Unhas feitas com calma e capricho.',
    theme: { bg: '#E9F0E4', ink: '#1E2A1C', accent: '#D14B6C', soft: '#D5E2CC', display: "'Archivo', sans-serif" },
    services: [['Mão', 'R$ 30'], ['Pé', 'R$ 35'], ['Esmaltação em gel', 'R$ 80']],
    hours: 'Ter a sáb · 9h às 18h',
    place: 'Atende em domicílio',
    size: 'm',
  },
  {
    id: 'slot-salao',
    kind: 'slot',
    name: 'Seu salão aqui',
    category: 'Salões de beleza',
    blurb: 'Espaço reservado para o próximo projeto.',
    size: 's',
  },
  {
    id: 'slot-servicos',
    kind: 'slot',
    name: 'Seu negócio aqui',
    category: 'Prestadores de serviço e pequenos negócios',
    blurb: 'Espaço reservado para o próximo projeto.',
    size: 's',
  },
]
