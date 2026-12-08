# Outline: Por que este blog (e como a IA entra nele)

**Ideia central:** apresentar o que vai ser publicado aqui e dizer, logo de saída, como a IA participa do processo: o que ela faz e o que continua sendo seu.
**Público:** quem chega pelo LinkedIn ou pela busca: engenheiros backend, gente de pagamentos/fintech, recrutadores.
**Idioma(s):** ambos. É curto e é a porta de entrada nos dois idiomas, então vale ter EN e PT com o mesmo `translationKey`.
**Slug:** `why-this-blog` (en) · `por-que-este-blog` (pt) · `translationKey: why-this-blog`
**Tamanho:** curto, ~400–600 palavras (2–3 min de leitura).

## Abertura (primeiro parágrafo)
- Opção A (direta): quem você é em uma frase e o motivo de sair do post solto no LinkedIn para um lugar seu, onde o texto fica, é encontrável e pode ser mais longo.
- Opção B (a transparência como gancho): começar pela IA. "Este blog foi montado e é revisado com ajuda de IA. O que você vai ler, porém, fui eu que escrevi." Já responde à pergunta que o leitor vai ter.

## Desenvolvimento
1. **O que vai ter aqui:** 3 ou 4 temas concretos, ligados ao que você faz no dia a dia. Sugestões tiradas do CV e do site:
   - backend em Go e Node.js, sistemas orientados a eventos (Kafka, filas);
   - pagamentos e conciliação financeira: idempotência, divergências, alto volume;
   - engenharia assistida por IA: spec antes do prompt, revisão, troubleshooting;
   - qualidade e confiabilidade em produção.
   Para cada tema, uma linha com um exemplo do tipo de post.
2. **Como a IA entra (o ponto central):** seja específico, porque "uso IA" sozinho não diz nada. O que é verdade hoje, pelo `CLAUDE.md` do repo:
   - **você:** escolhe o tema, escreve o texto, decide o que fica;
   - **IA (Claude Code):** propõe a estrutura (outline), revisa clareza, precisão técnica e SEO, gera a versão curta para o LinkedIn;
   - **o site:** foi construído com Claude Code, a partir de uma spec que você aprovou.
   Diga também o limite: a IA não escreve o post por você, e por quê (voz própria, responsabilidade pelo conteúdo técnico).
3. **Por que contar isso:** honestidade com o leitor e coerência com um dos temas do blog. Se você vai escrever sobre engenharia assistida por IA, mostrar o próprio processo é a primeira evidência.
4. **(Opcional) Frequência e formato:** só se você tiver um compromisso realista (ex.: um post por mês). Se não tiver, omita; promessa de frequência envelhece mal.

## Fechamento
- Convite curto: qual tema o leitor gostaria de ver primeiro, com a conversa no LinkedIn (o post já tem o link "Discuss this post on LinkedIn").
- Evite "fique ligado" ou "inscreva-se": não há newsletter.

## Visual sugerido
- Nenhum é necessário. Se quiser, um bloco simples mostrando a divisão de papéis (você × IA) como lista ou tabela, que já serve de resumo para quem só passa o olho.

## Cuidados na revisão
- O texto sobre IA vai ser lido com lupa: evite frases genéricas ("a IA é uma ferramenta poderosa", "no mundo atual").
- Não citar nomes de empresas nos exemplos, mesma regra dos cards do About.
- Tags sugeridas (1–5): `meta`, `ai`, `writing`.
