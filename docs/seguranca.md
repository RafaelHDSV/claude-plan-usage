# Segurança

> **Para que serve:** o que o mod lê e faz, e o que ele deliberadamente não faz.
> **Fonte da verdade:** as chamadas a `$` em `hooks/register.tsx`.
> **Relacionados:** [arquitetura](arquitetura.md) · [ambiente-e-operacao](ambiente-e-operacao.md)

## O que o mod usa

| Chamada | Para quê |
|---|---|
| `session.measure` e `$.session.usage()` | Ler porcentagens, contexto, custo e cache que o Claude Code já calcula |
| `$.state` (via `atom`) | Guardar `windows` e `isOpen` na sessão |
| `$.ui.resolve` e `$.ui.toast` | Desenhar a faixa e mostrar o aviso |

## O que o mod não faz

- Não lê credenciais, tokens nem arquivos do usuário (`$.fs` e `$.process` não são usados).
- Não faz chamadas de rede e não envia dados para fora.
- Não lê nem altera o conteúdo da conversa, nem o prompt do modelo.

Uma tentativa anterior de ler o uso direto da API do plano, com o token de login, foi descartada: o endpoint não é documentado e exigiria ler credenciais. Se alguém voltar a propor isso, esta é a razão para não fazer.

## Segredos

O repositório não tem `.env` nem segredo. Não adicione nenhum.
