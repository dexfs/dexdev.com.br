# Spec — dexdev.com.br (site pessoal + blog)

Status: **rascunho para aprovação** · Criado em 2026-12-07

Substitui o repositório de posts do LinkedIn por um site estático bilíngue com informações profissionais e blog. O LinkedIn passa a ser canal de distribuição.

---

## 1. Decisões fechadas

| Tema | Decisão |
|---|---|
| Gerador | Astro, a partir do template oficial `blog`, com o visual refeito |
| Estilo | Tailwind CSS |
| Conteúdo | MDX + content collections tipadas (Zod) |
| Runtime | Node ≥ 22.23.4 (exigido pelo Astro 7; local em Node 24), pnpm 10, TypeScript 6 (o `astro check` não aceita o 7) |
| Hospedagem | Vercel (build estático), Vercel Web Analytics (sem cookies) |
| Domínio | `dexdev.com.br` canônico (apex); `www` redireciona para o apex |
| Idiomas | EN padrão em `/`, PT em `/pt/`. Tradução opcional por post, ligada por `translationKey` |
| Marca | "André Santos" no título; `~/dexdev` como logotipo pequeno |
| Contato | Só LinkedIn: https://www.linkedin.com/in/andre-santos-swe/ (sem telefone nem e-mail) |
| CV | Sem PDF por enquanto; experiência só em HTML |
| Comentários | Não; a discussão acontece no post do LinkedIn |
| Repo | Esta pasta (`git init`), público no GitHub |

## 2. Mapa do site

```
/                     Home EN: intro curta + lista de posts (+ filtro por tag)
/<slug>               Post
/about                Currículo (one-pager, §2.1)
/tags/<tag>           Posts por tag
/search               Busca (Pagefind)
/rss.xml              Feed EN
/pt/...               Espelho em PT (mesmas rotas)
/pt/rss.xml           Feed PT
/404
```

Reestruturado em 2026-12-08: os posts passaram para a raiz e o currículo foi para `/about`. Slugs de post não podem colidir com rotas fixas (`about`, `search`, `tags`, `og`, `pt`, `blog`); o build falha se colidirem. `/blog/*` e `/pt/blog/*` redirecionam com 308 para a raiz (`vercel.json`).

**Home:** cargo do CV, nome, uma linha sobre os temas do blog, link "About me", chips de tags e a lista de posts.

**Header (todas as páginas):** `~/dexdev` (home) · About · Search · seletor EN|PT · toggle de tema.

### 2.1 About (layout A — one-pager)

1. **Hero:** texto do CV, sem alterações.
   - EN: "André Ferreira Santos" / "Senior Software Engineer (Go, Node.js, React.js)" / primeira frase do Professional Summary.
   - PT: mesmo título / primeira frase do Resumo Profissional.
   - CTA: "LinkedIn" e link de volta para os posts.
2. **Impact:** 3 a 4 números do resumo do CV (300K+ faturas/mês, −60% problemas recorrentes, −50% falsos negativos, 10+ anos).
3. **Selected work:** 4 cards anônimos (§4).
4. **Experience:** timeline compacta com empresa, cargo, período e stack. Os bullets completos ficam num `<details>` expansível.
5. **Skills:** agrupadas como no CV.
6. **Footer:** LinkedIn, RSS, © ano.

### 2.2 Post

Título, data, tempo de leitura, tags, link "Read in Portuguese / Ler em inglês" quando existir tradução, corpo MDX com Expressive Code e navegação para o post anterior e o próximo.

Na listagem de PT, os posts sem versão PT aparecem com o selo "(em inglês)", e o mesmo vale ao contrário na listagem de EN.

## 3. Estrutura do repositório

```
.
├── CLAUDE.md                 # reescrito (§6)
├── SPEC.md
├── astro.config.mjs
├── drafts/                   # fora do build
│   ├── _template/            # outline.md, review.md, assets/
│   └── YYYY-MM-DD-slug/      # outline.md + review.md do post em andamento
├── public/                   # favicon, robots.txt
└── src/
    ├── content.config.ts     # collections: blog
    ├── content/blog/
    │   ├── en/<slug>/index.mdx
    │   └── pt/<slug>/index.mdx
    ├── data/                 # content collections tipadas (src/content.config.ts)
    │   ├── profile/{en,pt}.yaml     # hero, resumo, impacto, skills, idiomas
    │   ├── experience/{en,pt}.yaml  # timeline
    │   └── work/{en,pt}.yaml        # cards de Selected work
    ├── i18n/                 # strings de UI + helpers de rota
    ├── components/
    ├── layouts/
    └── pages/                # [...lang] ou pastas espelhadas
```

**Frontmatter do post:**

```yaml
title: string          # até ~60 caracteres
description: string    # meta description, 120–160 caracteres
pubDate: date
updatedDate?: date
tags: string[]         # 1–5
translationKey: string # o mesmo nos dois idiomas
draft: boolean         # true = não entra no build de produção
heroImage?: image
```

## 4. Selected work (anônimo)

Os cards não citam empresas. Números que identificam a empresa viram descrições genéricas; métricas percentuais e de volume ficam.

| # | Título (EN) | Problema → solução → impacto |
|---|---|---|
| 1 | Financial reconciliation at scale | Divergências recorrentes no back office → análise de causa raiz e melhorias estruturais no backend → 300K+ faturas/mês, 100% dos incidentes recorrentes eliminados, 15 h/semana de operação economizadas |
| 2 | Zero Auth card verification | Falsos negativos na verificação de cartões → feature Zero Auth com integração direta a vários adquirentes → −50% de falsos negativos |
| 3 | Insurance quoting platform | Cotação lenta com vários parceiros → API do zero com processamento assíncrono (RabbitMQ) → 30s → 10s (−67%), ~50K cotações/dia, receita relevante já no primeiro trimestre |
| 4 | Microcredit platform from scratch | Processo em papel em 5 unidades → plataforma em nuvem com fluxos móveis em campo → R$ 10M+ em crédito concedido, aprovação de 1 semana para poucas horas |

Os textos em PT saem do CV em português. Cada card pode ganhar um link para um post depois.

## 5. Recursos técnicos

- **SEO:** `<title>`/meta por página, `hreflang` EN↔PT, canonical, sitemap (`@astrojs/sitemap` com i18n), `robots.txt`.
- **OG images:** geradas no build por post e por página (satori ou `astro-og-canvas`).
- **RSS:** um feed por idioma.
- **Busca:** Pagefind, indexado no build e filtrado por idioma.
- **Código:** Expressive Code (`astro-expressive-code`).
- **Tempo de leitura:** plugin remark.
- **Tema:** claro/escuro via `prefers-color-scheme` + toggle salvo em `localStorage`, sem flash (script inline no `<head>`).
- **Tipografia:** Fraunces (títulos) + IBM Plex Sans (texto) + IBM Plex Mono (números, datas, tags), self-hosted pela API de fontes do Astro (provider Fontsource).
- **Direção visual:** "livro-razão": papel quente, tinta escura, verde contábil como destaque, números tabulares com pontilhados de extrato. Tokens em `src/styles/global.css`.
- **Analytics:** `@vercel/analytics`.
- **Qualidade:** `astro check` + build no CI (GitHub Actions); Lighthouse ≥ 95 nas quatro categorias na home e num post.

As versões exatas de pacotes e APIs são conferidas na documentação atual (ctx7) na hora do scaffold.

## 6. Fluxo editorial (novo CLAUDE.md)

1. **Tema novo:** Claude cria `drafts/YYYY-MM-DD-slug/outline.md` com a estrutura (gancho, tópicos, CTA). Não escreve o post.
2. **Escrita:** o autor escreve em `src/content/blog/<lang>/<slug>/index.mdx` com `draft: true`.
3. **Revisão:** Claude aplica as correções direto no post (ortografia, gramática, pontuação, termos, frontmatter) e registra em `drafts/.../review.md` o que alterou e o que ficou pendente (rodada mais recente no topo), com os níveis [Crítico]/[Sugestão]/[Opcional]. Conteúdo novo (parágrafos, ideias, `description`, fechamento) só com autorização do autor.
   - **Critérios web:** gancho no primeiro parágrafo, uma ideia central, precisão técnica, voz do autor (sem cara de texto de IA), título ≤ 60 caracteres, description de 120–160 caracteres, headings hierárquicos, alt text, links válidos, consistência EN↔PT quando houver tradução.
4. **Publicação:** PR → preview da Vercel → `draft: false` → merge.
5. **Versão LinkedIn:** quando pedida, Claude sugere o post curto em `drafts/.../linkedin.md`, seguindo as regras antigas (≤ 3.000 caracteres, sem markdown, gancho em ~210 caracteres, 3–5 hashtags, link para o artigo).

## 7. Fases

| Fase | Entrega | Pronto quando |
|---|---|---|
| **0. Migração** | `git init`, `_template/` → `drafts/_template/`, novo `CLAUDE.md` | Repo inicializado, estrutura antiga removida |
| **1. Scaffold** | Template blog do Astro, Tailwind, MDX, i18n (rotas + strings), content collection com o schema do §3 | `pnpm build` passa; `/` e `/pt/` renderizam |
| **2. Dados** | YAMLs de profile, experience e work em EN/PT, extraídos dos CVs (sem telefone/e-mail/cidade; bullet duplicado da Stone só em 2021) | Conteúdo confere com os CVs |
| **3. Design** | Design tokens, tema claro/escuro, header/footer, home completa, layout de post, listagens | Revisão visual aprovada pelo autor (mobile + desktop) |
| **4. Recursos** | RSS, sitemap, hreflang, OG images, Pagefind, Expressive Code, tempo de leitura, analytics | Itens do §5 verificáveis no build |
| **5. Deploy** | Repo no GitHub, projeto na Vercel, DNS no registro.br (apex → Vercel, `www` → redirect), CI | `https://dexdev.com.br` no ar com HTTPS |
| **6. Lançamento** | Primeiro post ("Por que este blog", com a transparência sobre o uso de IA) com revisão + versão LinkedIn | Post publicado em pelo menos um idioma |

Os passos que só o autor pode fazer (criar repo e projeto na Vercel, se preferir, e configurar o DNS no registro.br) ficam sinalizados na fase 5.

## 8. Fora do escopo (por enquanto)

PDF do CV, e-mail/telefone, formulário de contato, comentários, newsletter, projetos pessoais (a estrutura de `work` já os comporta).

## 9. Pendências para o autor

- Corrigir no CV PT a falta de "Português (Nativo)" e, nos dois CVs, o bullet duplicado das seguradoras na Stone atual.
