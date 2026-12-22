# Especificação

> **Para que serve:** o que o mod `plan-usage` faz hoje para um humano.
> **Fonte da verdade:** `hooks/register.tsx` (eventos, atoms e árvore da faixa).
> **Relacionados:** [context](context.md) · [DESIGN](DESIGN.md) · [arquitetura](arquitetura.md)

**Ano:** 2026

## Objetivo

Quem usa a extensão do Claude Code no VS Code ou no Cursor não vê o consumo do plano; só o `/usage` mostra, sob demanda. O mod põe esse consumo numa faixa fixa acima do prompt, para a pessoa notar o limite antes de ele estourar.

## O que existe hoje

- **Faixa fechada (cabeçalho):** `Session (5h) 3% · 4h41m │ Week 32% · 2d 9h ▾`. Uma linha, com a porcentagem usada e o tempo até resetar de cada janela.
- **Faixa aberta:** clicar no cabeçalho mostra, em colunas (nome, valor, barra, complemento):
  - **Session (5h)** e **Week**: porcentagem, barra e horário do reset (`resets today at 7:10 PM · in 4h41m`).
  - **Context**: porcentagem e `120k of 1.0M`, com barra, quando o Claude Code informa o percentual.
  - **Session cost**: estimativa em dólares (`US$ 3.01`, `estimate`).
  - **Prompt cache**: `warm` ou `cold` e quando expira.
- **Cores por nível:** verde abaixo de 50%, amarelo de 50% a 80%, vermelho a partir de 80%.
- **Aviso (toast):** `Session (5h): 80% of the limit used`, uma vez por janela e por patamar (80% e 90%).
- **Dados na hora:** se a faixa é desenhada antes de chegar algum evento, o mod consulta o uso atual (`$.session.usage()`).
- **Configuração:** `MIN_SHOW` (só mostra a faixa quando alguma janela passa do percentual; padrão `0`, sempre) e `ALERTS` (patamares do aviso; padrão `[80, 90]`), no topo de `hooks/register.tsx`.

## O que não faz

- Não mostra nada fora de assinaturas claude.ai: sem o dado de limites, a faixa não aparece.
- Não aparece abaixo do prompt, nem como card inteiro clicável.
- Não remove o rótulo "From the plan-usage plugin" que a extensão desenha.
- Não guarda histórico de uso nem faz gráficos.
- Não altera a conversa nem o que o modelo vê.

## Critérios de qualidade

- Cores legíveis nos temas claro e escuro (cores do tema, não hex).
- Valores alinhados em colunas; a faixa aberta não pode ter linhas de alturas desiguais.
- Com dado ausente (sem limites, sem custo, sem cache), a faixa omite a linha em vez de mostrar valor vazio ou quebrar.
