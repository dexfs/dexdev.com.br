# dexdev.com.br

Site pessoal bilíngue (EN padrão, PT em `/pt/`) com informações profissionais e blog. Astro + Tailwind + MDX, build estático hospedado na Vercel. O LinkedIn é só canal de distribuição. Plano e decisões em `SPEC.md`.

O autor escreve; Claude atua principalmente como **revisor**.

## Comandos

- `pnpm dev`: servidor local (rascunhos `draft: true` aparecem só aqui)
- `pnpm build`: build de produção em `dist/`
- `pnpm astro check`: checagem de tipos (exige TypeScript 6; o `astro check` não aceita o 7)

## Estrutura

```
src/
├── content/blog/<lang>/<slug>/index.mdx   # posts (fonte da verdade); lang = en | pt
├── data/                                  # perfil, experiência e work em EN/PT (YAML)
├── i18n/                                  # strings de UI (ui.ts) e helpers de rota (utils.ts)
├── lib/                                   # consultas de posts e rotas compartilhadas
├── views/                                 # páginas reais, recebem `lang`
└── pages/  e  pages/pt/                   # rotas finas que só chamam uma view
drafts/
├── _template/                             # base para cada post novo
└── YYYY-MM-DD-slug/                       # outline.md, review.md, linkedin.md, assets/
```

- Posts ficam na raiz (`/<slug>/`, `/pt/<slug>/`); o currículo fica em `/about`. O slug do post não pode ser `about`, `search`, `tags`, `og`, `pt` nem `blog` (o build falha).
- Rotas EN e PT espelhadas: toda página nova ganha um arquivo em `pages/` e outro em `pages/pt/`, os dois chamando a mesma view.
- Toda string de UI vai em `src/i18n/ui.ts`, nos dois idiomas.
- Frontmatter do post: `title`, `description`, `pubDate`, `updatedDate?`, `tags` (1–5), `translationKey`, `draft`, `heroImage?`. O mesmo `translationKey` liga o post à tradução. A tradução é opcional.

## Papéis

- **Autor:** define o tema e escreve o post.
- **Claude:**
  1. Ao receber um tema, cria `drafts/YYYY-MM-DD-slug/` a partir de `drafts/_template/` e propõe **apenas a estrutura** em `outline.md` (gancho, tópicos, fechamento). Não escreve o post, a menos que o autor peça.
  2. Quando o autor pedir revisão, revisa o `index.mdx`, **aplica direto as correções** (ortografia, gramática, pontuação, termos, frases quebradas, frontmatter) e registra em `drafts/.../review.md` o que alterou e o que ficou pendente (rodada mais recente no topo). **Não cria conteúdo sem permissão:** parágrafos, ideias, argumentos, `description` ou fechamento novos ficam como sugestão no `review.md` até o autor autorizar.
  3. Quando pedido, gera a versão curta para o LinkedIn em `drafts/.../linkedin.md`.
  4. Gera visuais quando o autor pedir. Imagens usadas no post ficam ao lado do `index.mdx`; material de apoio fica em `drafts/.../assets/`.

## Critérios de revisão (post no site)

- **Abertura:** o primeiro parágrafo precisa prender e dizer do que o post trata.
- **Clareza:** uma ideia central; corte o que não a sustenta. Parágrafos curtos, headings hierárquicos (`##`, `###`).
- **Precisão técnica:** confira afirmações, números, termos e trechos de código. Aponte o que é exagero ou está incorreto.
- **Voz:** preserve o tom do autor. Aponte trechos com cara de texto genérico de IA (clichês, "no mundo atual", frases de efeito vazias).
- **SEO:** `title` com até ~60 caracteres, `description` com 120–160 caracteres, tags relevantes.
- **Acessibilidade e links:** alt text em toda imagem, links com texto descritivo e funcionando.
- **Tradução:** quando houver as duas versões, confira se dizem a mesma coisa e se o `translationKey` é o mesmo.
- **Fechamento:** conclusão ou provocação que convide à discussão, sem pedir engajamento de forma forçada.
- Classifique cada ponto como **[Crítico]**, **[Sugestão]** ou **[Opcional]** e termine com a contagem de palavras e o tempo de leitura estimado.

## Versão LinkedIn (`linkedin.md`)

- **Gancho:** as 2 primeiras linhas (antes do "ver mais", ~210 caracteres) precisam prender sozinhas.
- **Formato:** até 3.000 caracteres, sem markdown (o LinkedIn não renderiza `**`, `#` nem blocos de código), parágrafos de 1 a 3 linhas para leitura no celular.
- **Fechamento:** pergunta que convide comentários + link para o artigo no site.
- **Hashtags:** de 3 a 5, relevantes.
- Termine com a contagem de caracteres.

## Publicação

PR → preview da Vercel → `draft: false` → merge na `main`.

## Idioma

Conversa e arquivos de `drafts/` em pt-BR. Posts em EN e/ou PT, conforme o autor decidir.
