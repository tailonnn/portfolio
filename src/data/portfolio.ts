// ---------------------------------------------------------------
// PORTFÓLIO — para adicionar um trabalho, copie um item e edite.
//
// kind: 'modelo' → página-modelo publicada, de negócio fictício
// kind: 'real'   → projeto publicado de um cliente
//
// As imagens ficam em src/assets/hero/ (versão de computador
// 1600×1000 e de celular 585×1266, em .webp).
// ---------------------------------------------------------------
import cedro from '../assets/hero/cedro.webp'
import cedroM from '../assets/hero/cedro-m.webp'
import lumi from '../assets/hero/lumi.webp'
import lumiM from '../assets/hero/lumi-m.webp'
import plume from '../assets/hero/plume.webp'
import plumeM from '../assets/hero/plume-m.webp'

export type Project = {
  id: string
  kind: 'modelo' | 'real'
  name: string
  category: string
  url: string
  image: string
  phone: string
}

export const PROJECTS: Project[] = [
  {
    id: 'cedro',
    kind: 'modelo',
    name: 'Cedro Barbearia',
    category: 'Barbearia',
    url: 'https://tailonnn.github.io/previas/modelo-barbearia-cedro/',
    image: cedro,
    phone: cedroM,
  },
  {
    id: 'lumi',
    kind: 'modelo',
    name: 'Lumi Esmalteria',
    category: 'Unhas',
    url: 'https://tailonnn.github.io/previas/modelo-unhas-lumi/',
    image: lumi,
    phone: lumiM,
  },
  {
    id: 'plume',
    kind: 'modelo',
    name: 'Plume Lash Studio',
    category: 'Cílios e sobrancelhas',
    url: 'https://tailonnn.github.io/previas/modelo-cilios-plume/',
    image: plume,
    phone: plumeM,
  },
]
