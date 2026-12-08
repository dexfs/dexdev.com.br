# Deploy: Vercel + dexdev.com.br

Passos que dependem das suas contas. O código já está em https://github.com/dexfs/dexdev.com.br com CI verde.

## 1. Projeto na Vercel

1. Acesse https://vercel.com/new e importe `dexfs/dexdev.com.br`.
2. A Vercel detecta Astro e pnpm sozinha. Confira:
   - Build command: `pnpm build` (inclui a indexação do Pagefind)
   - Output directory: `dist`
   - Node.js: 24.x (Settings → General). O Astro 7 exige ≥ 22.23.4.
3. Deploy. A URL `*.vercel.app` já funciona.
4. **Analytics:** no projeto, aba Analytics → Enable. O componente `<Analytics />` já está no `<head>`.

Alternativa via CLI: `! npx vercel login` e depois `npx vercel link` / `npx vercel --prod` nesta pasta.

## 2. Domínio

1. No projeto: Settings → Domains → adicione `dexdev.com.br` e `www.dexdev.com.br`.
2. Marque `www.dexdev.com.br` para **redirecionar** para `dexdev.com.br` (308).
3. A Vercel mostra os registros DNS esperados. Os valores são específicos do projeto; copie-os do painel, nunca de outro projeto ou de exemplos antigos:

| Tipo | Nome | Valor |
|---|---|---|
| A | `@` (dexdev.com.br) | IP mostrado em Settings → Domains |
| CNAME | `www` | destino mostrado em Settings → Domains (formato `<hash>.vercel-dns-0XX.com`) |

## 3. DNS na Cloudflare

O registro.br só aponta os nameservers para a Cloudflare; os registros ficam lá.

1. Cloudflare → `dexdev.com.br` → DNS → Records. Crie os dois registros acima e remova registros A/AAAA/CNAME antigos para `@` e `www`.
2. **Proxy status: DNS only (nuvem cinza)** nos dois. Com o proxy laranja, a Cloudflare responde com os IPs dela, e a Vercel não consegue confirmar o registro nem validar o certificado (https://vercel.com/docs/domains/managing-dns-records).
3. Se algum dia ligar o proxy, use SSL/TLS em **Full (strict)**. O modo Flexible causa loop de redirect com a Vercel.
4. A propagação costuma levar minutos. A Vercel emite o certificado HTTPS sozinha quando o DNS resolve.

## 4. Conferência

- `https://dexdev.com.br` abre o site e `https://www.dexdev.com.br` redireciona.
- `https://dexdev.com.br/pt/` abre a versão em português.
- `https://dexdev.com.br/og/site-en.png` mostra a imagem OG.
- Cole a URL no LinkedIn Post Inspector (https://www.linkedin.com/post-inspector/) para validar o card.
