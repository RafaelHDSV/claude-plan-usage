# claude-plan-usage — contexto

> **Para que serve:** hub da regra `ai-context` — o que o mod é e para qual documento ir antes de editar código.
> **Fonte da verdade:** os documentos do índice; cada um declara os arquivos de código que descreve.
> **Relacionados:** [especificacao](especificacao.md) · [ambiente-e-operacao](ambiente-e-operacao.md) · [DESIGN](DESIGN.md)

Leia este arquivo no início de qualquer prompt. Detalhe técnico vive no documento dono, não aqui.

**Pacote:** mod `plan-usage` (manifesto em `.claude-plugin/plugin.json`) | **Versão:** 0.1.0 | **Ano:** 2026

## Objetivo

Mostrar, numa faixa acima da caixa de prompt da extensão do Claude Code (VS Code e Cursor), quanto do plano claude.ai já foi usado: janela de 5 horas e limite semanal, com porcentagem e tempo até resetar. Ao abrir a faixa, mostra também contexto, custo da sessão e cache do prompt. Para quem trabalha dentro do editor e não quer digitar `/usage` para saber o limite.

## Stack

| Camada | Tecnologia |
|---|---|
| Front | Elementos da API de mods do Claude Code (`Box`, `Text`, `Button`) em TSX; sem React, sem CSS próprio |
| Back | N/A |
| Banco | N/A (estado da sessão em `$.state`, via `atom`) |
| Tooling | Binário do Claude Code da extensão (`plugin validate`); sem Node, sem Yarn, sem build |

## Portas e URLs

N/A. O mod não abre porta nem chama rede: lê os números que o Claude Code entrega.

## Decisões fixas

1. O nome do plugin é `plan-usage`: prefixos `claude-`, `anthropic-` e semelhantes são reservados pelo validador. O repositório pode ter outro nome.
2. A faixa é uma `ui.render` em `AbovePrompt`: a extensão não oferece lugar abaixo do prompt.
3. Só o cabeçalho é clicável: no VS Code, um `Button` com `Box` dentro vira só texto.
4. Cores vêm do tema (`success`, `warning`, `error`), nunca hex fixo.
5. O texto da faixa é em inglês; a documentação é em pt-BR (README também em inglês, como padrão).

## Estado atual

- Faixa fechada e aberta funcionando na extensão do Cursor (testado na 2.1.355).
- Aviso (toast) ao cruzar 80% e 90%.
- Barras de progresso em sessão, semana e contexto.
- Sem testes automatizados; a conferência visual é manual.

Detalhe de produto: [especificacao](especificacao.md). O que mudou quando: [historico-de-mudancas](historico-de-mudancas.md).

## Índice

| Documento | Conteúdo | Quando ler |
|---|---|---|
| [context.md](context.md) | Este hub | Sempre, no início do prompt (regra `ai-context`) |
| [especificacao.md](especificacao.md) | O que a faixa mostra e faz hoje | Antes de propor ou mudar o que aparece |
| [arquitetura.md](arquitetura.md) | Eventos, estado e como o mod é carregado | Antes de mexer em hooks, estado ou carregamento |
| [ambiente-e-operacao.md](ambiente-e-operacao.md) | Instalação, validação, recarga | Antes de instalar, validar ou depurar |
| [seguranca.md](seguranca.md) | O que o mod lê e o que não lê | Antes de dar ao mod acesso a algo novo |
| [DESIGN.md](DESIGN.md) | Cores, grade, componentes da faixa | Antes de mudar visual ou layout |
| [publicacao.md](publicacao.md) | Roteiro para publicar o mod e decisões pendentes | Antes de criar repositório, marketplace ou submeter o mod |
| [historico-de-mudancas.md](historico-de-mudancas.md) | Mudanças por data | Só para o que mudou quando |
| [README.md](../README.md) | Pitch do repositório | Onboarding humano |

## Manutenção

Código vence documentação. A regra `ai-context` manda ler este hub e o documento dono **antes** de editar, e atualizar o dono **no mesmo turno** em que o código muda.
