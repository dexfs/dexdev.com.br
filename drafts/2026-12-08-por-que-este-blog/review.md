# Revisões

<!-- Rodada mais recente no topo -->

## Rodada 2: 2026-12-08 (pt)

**[Aplicado no texto, com autorização do autor]**
- Parágrafo dos temas: "Os temas vão girar em torno de desenvolvimento e arquitetura de software."
- Fechamento: "Se algum post te ajudar, ou se discordar de algo, me chama no LinkedIn."
- `description` (120 caracteres): "Por que criei este blog: um lugar para registrar o que aprendo e estudo sobre desenvolvimento e arquitetura de software."
- Parágrafo sobre o papel da IA: descartado pelo autor.
- Fora do post: a descrição do site (home, Google, RSS) passou a "desenvolvimento e arquitetura de software", em EN e PT.

**[Crítico]**
- Versão EN (`src/content/blog/en/why-this-blog/`) continua vazia. Apague a pasta se o post for só em PT; senão um post vazio vai ao ar.

**[Sugestão]**
- Tags `[meta, ai]`: o post não trata mais de IA como tema. `[meta]` sozinha, ou `[meta, arquitetura]`, combina melhor com o texto.

**[Opcional]**
- Aspas em "blog" e "todo esse tempo de mercado": mantidos como estão (ver rodada 1).

**Palavras:** 70 · **Leitura:** < 1 min. Curto, mas coerente para um post de apresentação.

## Rodada 1: 2026-12-08 (pt)

O começo é bom: honesto, pessoal e com a sua voz. Admitir a dificuldade de documentar é um gancho melhor do que qualquer frase de efeito. Mantenha.

**[Crítico]**
- **A parte da IA ainda não está clara**, e esse era o objetivo do post. "Agora que temos auxílio da AI" não diz o que a IA faz. O leitor fica sem saber se a IA escreve, revisa ou só ajudou a montar o site. Falta um parágrafo dizendo, em concreto, o que é seu e o que é da IA. No outline, ponto 2: você escolhe o tema e escreve; a IA sugere a estrutura, revisa e gera a versão para o LinkedIn; o site foi construído com Claude Code.
- **Falta dizer o que vai ter aqui.** O título promete "por que", e isso o texto responde. Mas quem chega não sabe sobre o que você vai escrever. Duas ou três linhas com os temas resolvem (backend em Go/Node, pagamentos e conciliação, engenharia com IA, ou os que você preferir).
- **`description` ainda é o TODO.** Precisa de 120 a 160 caracteres. É o texto que aparece no Google e no card do LinkedIn.
- **Versão EN está vazia.** Se for publicar só em PT por enquanto, apague `src/content/blog/en/why-this-blog/`. Do contrário, um post vazio vai ao ar junto quando virar `draft: false`.

**[Aplicado no texto]**
- Frase longa do 2º parágrafo dividida em duas ("...sempre que possível. Vai servir pra consulta futura e, quem sabe, ajudar alguém.").
- "AI" → "IA"; "auxilio" → "auxílio"; "esse blog" → "este blog"; vírgulas após "mercado" e "Dito isso".
- Quebra de linha no meio da 1ª frase removida.
- Comentário `{/* Escreva o post aqui... */}` removido.

**[Sugestão]**
- As aspas em "blog" passam a ideia de que não é um blog de verdade. Se for intencional (tom de caderno de notas), mantenha; se não, tire. Não alterei porque muda o tom.
- **Fechamento:** o texto termina sem conclusão. Uma frase convidando a conversa no LinkedIn ou perguntando que tema o leitor quer ver primeiro basta. (Conteúdo novo: aguarda sua autorização.)

**[Opcional]**
- "Mesmo com todo esse tempo de mercado": o leitor não sabe quanto tempo é. "Mesmo com mais de 10 anos de mercado" é concreto e bate com o About. Não alterei porque muda o que você disse.

**Palavras:** 55 · **Leitura:** < 1 min (meta do outline: 400–600 palavras, 2–3 min)
