# Outline: Spec-Driven Development com Claude Code na prática

**Ideia central:** usar IA para escrever código rende mais quando a spec vem antes do prompt. A spec é o contrato que o agente executa, e a revisão passa a ser contra a spec, não contra a intuição.
**Público:** engenheiros backend que já usam Copilot/Claude Code e sentem que o resultado é inconsistente.
**Idioma(s):** en (pt depois, opcional)
**Slug:** `spec-driven-development-claude-code` (en) · `desenvolvimento-orientado-a-spec-claude-code` (pt)

## Abertura (primeiro parágrafo)
- Opção A (dor): o agente entregou um PR que compila, passa nos testes e resolve o problema errado. O defeito não estava no código, estava no pedido.
- Opção B (número): um caso real seu de RCA ou entrega em que a spec cortou idas e voltas. Só use se tiver o número.

## Desenvolvimento
1. **O problema do prompt solto:** o agente preenche lacunas com suposições plausíveis; em sistemas financeiros, suposição plausível vira divergência de conciliação.
2. **O que entra numa spec curta:** objetivo, fora de escopo, contratos (API, eventos, schema), critérios de aceite verificáveis, casos de borda (idempotência, retry, timeout de parceiro).
3. **O fluxo:** entrevista ("grill") → spec → plano em fases → execução por fase → verificação contra os critérios. Mostrar um trecho de spec real (anonimizado) num bloco de código.
4. **Onde a IA ajuda além do código:** análise de causa raiz e troubleshooting, citados no seu CV. Um exemplo concreto vale mais que a lista.
5. **Limites:** quando a spec é overkill (bug de uma linha), e o custo de manter a spec viva.

## Fechamento
- Pergunta para a discussão no LinkedIn: "Você revisa o PR do agente contra o quê?"

## Visual sugerido
- Diagrama do fluxo grill → spec → fases → verificação (posso gerar em SVG para `assets/`).
- Bloco de código com um trecho de spec antes/depois.
