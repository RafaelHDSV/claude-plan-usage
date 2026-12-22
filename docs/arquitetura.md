# Arquitetura

> **Para que serve:** como o mod é carregado, quais eventos ele ouve e onde guarda estado.
> **Fonte da verdade:** `.claude-plugin/plugin.json`, `hooks/hooks.json`, `hooks/register.tsx`, `types/index.d.ts`.
> **Relacionados:** [context](context.md) · [ambiente-e-operacao](ambiente-e-operacao.md) · [DESIGN](DESIGN.md)

## Visão

Um mod do Claude Code é um plugin sem processo próprio: o motor do Claude Code carrega o módulo de hooks e chama as funções dele. Aqui são quatro arquivos que importam:

| Arquivo | Papel |
|---|---|
| `.claude-plugin/plugin.json` | Nome (`plan-usage`), versão e o contrato de tipos |
| `hooks/hooks.json` | Aponta o módulo: `{ "modules": ["./register.tsx"] }` |
| `hooks/register.tsx` | Os dois hooks e o desenho da faixa |
| `types/index.d.ts` | Declara o estado do mod (`windows`, `isOpen`) em `PluginState` |

`tsconfig.json` e `.claude-plugin/types/` são gerados pelo Claude Code para o editor; não são código do mod.

## Ciclo

1. **`session.measure`** dispara depois de cada turno e quando uma janela de limite muda um ponto inteiro. Se `rateLimits` mudou, o mod grava `windows` (atom) e, se um patamar de `ALERTS` foi cruzado, mostra o toast.
2. **`ui.render` em `AbovePrompt`** desenha a faixa. Lê `windows` e `isOpen`. Se `windows` está vazio, consulta `$.session.usage()` e guarda o resultado. Aberta, também lê contexto, custo e cache de `$.session.usage()`.
3. **Clique no cabeçalho** alterna `isOpen`; a escrita redesenha a faixa.

## Estado

| Atom | Tipo | Vive |
|---|---|---|
| `plan-usage.windows` | lista de `{ kind, percentUsed, resetsAt? }` | na sessão (`$.state`) |
| `plan-usage.isOpen` | booleano | na sessão |

Variáveis do próprio módulo (o mapa de avisos já dados) recomeçam a cada recarga do mod.

## Fronteiras

| Fronteira | Nota |
|---|---|
| Superfície | Só desenha onde há `AbovePrompt`: VS Code, Cursor, terminal, app desktop. `BesidePrompt` não existe no VS Code |
| `Button` | No VS Code, filhos `Box` viram só o rótulo; por isso o botão tem só `Text` |
| Rede e disco | Nenhuma; ver [seguranca](seguranca.md) |
