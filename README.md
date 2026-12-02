# Site portfólio · Tailon Felippe Vieira

Landing page autoral para divulgar o serviço de criação de landing pages.
Stack: Vite + React + TypeScript + GSAP (ScrollTrigger). CSS próprio, sem framework.

## Rodar

```bash
npm install
npm run dev      # desenvolvimento em http://localhost:5173
npm run build    # gera /dist para hospedar (GitHub Pages, Netlify, Vercel...)
```

## Onde editar

| O quê | Arquivo |
|---|---|
| Número do WhatsApp | `src/data/site.ts` → `WHATSAPP_URL` |
| Instagram (aparece no rodapé quando preenchido) | `src/data/site.ts` → `INSTAGRAM_URL` |
| Preço e itens do plano | `src/data/site.ts` → `PRICE`, `PLAN_ITEMS` |
| Perguntas frequentes | `src/data/site.ts` → `FAQ` |
| Projetos do portfólio | `src/data/portfolio.ts` → `PROJECTS` |
| Cores e tipografia | `src/styles.css` → bloco `:root` |
| Mascote (Dobra) | `src/components/Dobra.tsx` |

### Adicionar um projeto real ao portfólio

1. Salve um print da página em `public/portfolio/nome.webp`.
2. Em `src/data/portfolio.ts`, adicione um item com `kind: 'real'`, `url` e `image: '/portfolio/nome.webp'`.
3. Para liberar um espaço reservado, remova um item com `kind: 'slot'`.

## Estrutura

- `src/sections/` uma seção por arquivo (Hero, Transformation, About, Why, Services, Portfolio, Plan, Process, Faq, Final).
- `src/components/DemoSite.tsx` mini landing pages de demonstração, desenhadas em HTML/CSS.
- Respeita `prefers-reduced-motion`: sem animações de rolagem, a narrativa de transformação vira uma lista com o resultado final.

## Publicação

Cada push na branch `main` publica o site no GitHub Pages automaticamente (`.github/workflows/deploy.yml`).
Para usar um domínio próprio, configure em Settings → Pages → Custom domain.
