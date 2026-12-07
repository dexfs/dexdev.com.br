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
3. A Vercel mostra os registros DNS esperados. Use os valores exibidos no painel; os de hoje costumam ser:

| Tipo | Nome | Valor |
|---|---|---|
| A | `@` (dexdev.com.br) | `76.76.21.21` |
| CNAME | `www` | `cname.vercel-dns.com` |

## 3. DNS no registro.br

1. https://registro.br → Painel → `dexdev.com.br` → DNS.
2. Se o domínio usa os servidores DNS do registro.br, entre em **Editar zona** e crie os dois registros acima. Remova registros A/CNAME antigos para `@` e `www`, se houver.
3. A propagação leva de minutos a algumas horas. A Vercel emite o certificado HTTPS sozinha quando o DNS resolve.

## 4. Conferência

- `https://dexdev.com.br` abre o site e `https://www.dexdev.com.br` redireciona.
- `https://dexdev.com.br/pt/` abre a versão em português.
- `https://dexdev.com.br/og/site-en.png` mostra a imagem OG.
- Cole a URL no LinkedIn Post Inspector (https://www.linkedin.com/post-inspector/) para validar o card.
