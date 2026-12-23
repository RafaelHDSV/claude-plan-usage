# Histórico de mudanças

> **Para que serve:** o que mudou e quando, por data. Não é o estado atual: para isso, [context](context.md) e [especificacao](especificacao.md).
> **Fonte da verdade:** decisões tomadas durante o desenvolvimento do mod.
> **Relacionados:** [context](context.md)

### 2026-12-23 — Preparação para publicar

- Licença MIT (`LICENSE`), `author`, `license` e `repository` no `plugin.json`, `owner` no `marketplace.json`.
- READMEs com seção de instalação pelo marketplace, licença e aviso de que o projeto não é afiliado à Anthropic.
- `plugin validate` passa; resta só o aviso de ícone ausente. Nada foi publicado: o repositório segue privado.

### 2026-12-22 — Primeira versão

- Faixa acima do prompt com janela de 5 horas e limite semanal.
- Cabeçalho clicável que abre contexto, custo da sessão e cache do prompt, com barras de progresso.
- Aviso ao cruzar 80% e 90%.
- Texto da faixa em inglês.
- Nome do plugin `plan-usage`: `claude-plan-usage` foi recusado pelo validador (prefixo reservado).
