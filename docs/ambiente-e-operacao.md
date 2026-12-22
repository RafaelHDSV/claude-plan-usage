# Ambiente e operação

> **Para que serve:** como instalar, validar e depurar o mod.
> **Fonte da verdade:** `.claude-plugin/plugin.json`, `hooks/hooks.json` e o comportamento do Claude Code que carrega mods.
> **Relacionados:** [context](context.md) · [arquitetura](arquitetura.md)

## Requisitos

- Extensão do Claude Code com suporte a mods. Testado na 2.1.355, no Cursor.
- Assinatura claude.ai (Pro, Max ou Ultra). Sem ela o Claude Code não informa os limites.
- Não há Node, Yarn, `package.json`, `.env` nem build: o Claude Code compila o TSX.

## Instalação local

O Claude Code carrega mods de `~/.claude/dev-mods/<id-da-sessão>/<nome-do-mod>/` e recarrega sozinho quando um arquivo muda. O id muda a cada sessão nova, então a junção abaixo precisa ser refeita (PowerShell):

```powershell
New-Item -ItemType Junction `
  -Path "$HOME\.claude\dev-mods\<id-da-sessão>\claude-plan-usage" `
  -Target "<caminho>\claude-plan-usage"
```

A documentação dos mods também cita `claude --plugin-dir <pasta>` e `CLAUDE_CODE_PLUGIN_DIRS`; esses dois caminhos não foram testados.

## Validar

Use o binário que vem com a extensão. O `claude` do `PATH` pode ser mais antigo (aqui estava na 2.1.220) e rejeita o formato de mods:

```text
<pasta-da-extensão>\resources\native-binary\claude.exe plugin validate .
```

O validador também lista pendências para publicar o mod em diretório (licença, ícone, autor). Elas não afetam o uso local.

## Depuração

- A faixa não aparece: os limites só chegam depois da primeira resposta da API. Se continuar sem aparecer, confira se a conta é claude.ai.
- Mudou o código e nada mudou na tela: o mod recarrega quando o turno termina; mande uma mensagem.
- O Claude Code registra falhas de hook em uma linha discreta na conversa e no log de debug (`claude --debug`).

## Conferência visual

Não há testes automatizados. Depois de mudar o desenho, abra a faixa fechada e aberta nos temas claro e escuro e confira alinhamento e cores. Nomes de plugin são validados: não use prefixos reservados (`claude-`, `anthropic-`).
