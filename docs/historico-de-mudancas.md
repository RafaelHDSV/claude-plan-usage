# Histórico de mudanças

> **Para que serve:** o que mudou e quando, por data. Não é o estado atual: para isso, [context](context.md) e [especificacao](especificacao.md).
> **Fonte da verdade:** decisões tomadas durante o desenvolvimento do mod.
> **Relacionados:** [context](context.md)

### 2026-12-23 — Preparação para publicar

- Instalação testada pelo GitHub (shell) e pelo `/plugin` da extensão; READMEs trazem os dois caminhos. Repositório público.

- Licença MIT (`LICENSE`), `author`, `license` e `repository` no `plugin.json`, `owner` no `marketplace.json`.
- READMEs com seção de instalação pelo marketplace, licença e aviso de que o projeto não é afiliado à Anthropic.
- Descrição no `marketplace.json`. O ícone (`.claude-plugin/icon.png`) foi criado e depois removido no mesmo dia, porque só o diretório da Anthropic o usa e esse caminho não será seguido; `plugin validate` passa, com o aviso `ICON_MISSING`.
- Instalação testada pelo marketplace a partir da pasta local, com `CLAUDE_CONFIG_DIR` temporário: `plugin marketplace add` e `plugin install` funcionaram (versão 0.1.1, escopo user). Nesse momento o repositório ainda era privado; depois foi tornado público.

### 2026-12-22 — Primeira versão

- Faixa acima do prompt com janela de 5 horas e limite semanal.
- Cabeçalho clicável que abre contexto, custo da sessão e cache do prompt, com barras de progresso.
- Aviso ao cruzar 80% e 90%.
- Texto da faixa em inglês.
- Nome do plugin `plan-usage`: `claude-plan-usage` foi recusado pelo validador (prefixo reservado).
