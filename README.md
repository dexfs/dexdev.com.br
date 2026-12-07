# dexdev.com.br

Personal site and blog of André Ferreira Santos — Senior Software Engineer (Go, Node.js, React.js).

Built with [Astro](https://astro.build), Tailwind CSS and MDX. English at `/`, Portuguese at `/pt/`. Deployed on Vercel.

```sh
pnpm install
pnpm dev      # drafts are visible here
pnpm check    # type-check
pnpm build    # static build + Pagefind search index
```

- Posts: `src/content/blog/<en|pt>/<slug>/index.mdx`
- Profile, experience and selected work: `src/data/*/<en|pt>.yaml`
- UI strings: `src/i18n/ui.ts`
