<p align="center">
  <strong>claude-plan-usage</strong>
</p>

<p align="center">
  <strong>O uso do seu plano do Claude sempre à vista, acima do prompt.</strong><br />
  Janela de 5 horas, limite semanal, contexto, custo e cache, sem digitar <code>/usage</code>.
</p>

<p align="center">
  <img alt="Mod do Claude Code" src="https://img.shields.io/badge/Claude%20Code-mod-d97757" />
  <img alt="VS Code e Cursor, pela extensão do Claude Code" src="https://img.shields.io/badge/VS%20Code%20%7C%20Cursor-via%20extens%C3%A3o%20do%20Claude%20Code-007acc" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-JSX-3178c6" />
</p>

<p align="center">🇧🇷 Português · <a href="README.md">🇺🇸 English</a></p>

<p align="center">
  <img alt="A faixa aberta, logo acima da caixa de prompt: Session (5h), Week e Context com barras de progresso, mais custo da sessão e cache do prompt" src="assets/faixa-aberta.png" width="560" />
</p>

<p align="center">
  <img alt="A faixa fechada, uma linha logo acima da caixa de prompt: Session (5h) e Week com porcentagem e tempo até resetar" src="assets/faixa-fechada.png" width="560" />
</p>

## 🤔 O problema

A extensão do Claude Code não mostra quanto do plano você já gastou. O que existe é o `/usage`, que abre um diálogo sob demanda, e a barra de status só funciona no terminal. Quem trabalha dentro do editor descobre o limite quando ele estoura. Este mod coloca esse número numa faixa fixa acima da caixa de prompt.

## ✨ O que a faixa mostra

| | O quê | Detalhe |
|---|---|---|
| ⏱️ | **Janela de 5 horas** | Porcentagem usada e tempo até resetar |
| 📅 | **Limite semanal** | Porcentagem usada e quando reseta |
| 🧠 | **Contexto** | Quanto da janela de contexto da conversa está ocupado |
| 💵 | **Custo da sessão** | Estimativa em dólares, não é a cobrança |
| 🔥 | **Cache do prompt** | Se está quente ou frio e quando expira |

As cores seguem o tema: verde abaixo de 50%, amarelo de 50% a 80%, vermelho acima disso. Ao cruzar 80% e 90%, o mod mostra um aviso (toast), uma vez por janela.

## 🧭 Como usar

1. Instale o mod (abaixo) e abra uma conversa na extensão.
2. Mande uma mensagem: os limites só chegam depois da primeira resposta da API.
3. A faixa aparece acima do prompt. Clique nela para abrir os detalhes, e clique de novo para fechar.

## 📦 Instalar pelo marketplace

**No editor:** digite `/plugin`, pesquise o marketplace `RafaelHDSV/claude-plan-usage` e adicione, depois vá à lista de plugins, pesquise `plan-usage` e instale. Envie uma mensagem: a faixa aparece depois da primeira resposta.

**Pelo shell:**

```bash
claude plugin marketplace add RafaelHDSV/claude-plan-usage
claude plugin install plan-usage@plan-usage-marketplace
```

Os dois caminhos foram testados (versão 0.1.1, escopo user).

## 🚀 Instalar localmente

Precisa de: extensão do Claude Code com suporte a mods (testado na 2.1.355, no Cursor) e uma assinatura claude.ai. Sem assinatura o Claude Code não informa os limites do plano.

```powershell
# Aponta a pasta de mods da sessão para este repositório
New-Item -ItemType Junction `
  -Path "$HOME\.claude\dev-mods\<id-da-sessão>\claude-plan-usage" `
  -Target "<caminho>\claude-plan-usage"
```

O Claude Code carrega mods de `~/.claude/dev-mods/<id-da-sessão>/` e recarrega o mod sozinho quando um arquivo muda. O id muda a cada sessão nova, então a junção precisa ser refeita. A documentação dos mods também cita `claude --plugin-dir <pasta>` e a variável `CLAUDE_CODE_PLUGIN_DIRS`; eu não testei esses dois caminhos.

## ⚙️ Ajustes

No topo de [`hooks/register.tsx`](hooks/register.tsx):

| Constante | O que faz | Padrão |
|---|---|---|
| `MIN_SHOW` | Só mostra a faixa quando alguma janela passa desse percentual | `0` (sempre) |
| `ALERTS` | Percentuais que disparam o aviso | `[80, 90]` |

## ⚠️ Limites conhecidos

- **Só o cabeçalho é clicável.** No VS Code e no Cursor, um botão com caixas dentro vira só texto, então o card inteiro não pode ser um botão sem perder as cores e o alinhamento.
- **A faixa fica acima do prompt**, não abaixo. A extensão não oferece um lugar abaixo.
- **O rótulo "From the plan-usage plugin"** é desenhado pela extensão; o mod não consegue removê-lo.
- **Texto da faixa em inglês.**

## 🧪 Validar

Use o binário do Claude Code que vem com a extensão. O `claude` do `PATH` pode ser mais antigo e não conhecer mods.

```text
<pasta-da-extensão>\resources\native-binary\claude.exe plugin validate .
```

## 📚 Documentação

| Para | Leia |
|---|---|
| Ver o panorama e o índice | [context.md](docs/context.md) |
| Saber o que a faixa mostra e o que não faz | [especificacao.md](docs/especificacao.md) |
| Entender eventos, estado e como o mod é carregado | [arquitetura.md](docs/arquitetura.md) |
| Instalar, validar e depurar | [ambiente-e-operacao.md](docs/ambiente-e-operacao.md) |
| Saber o que o mod lê (e o que não lê) | [seguranca.md](docs/seguranca.md) |
| Mudar cores, grade ou layout | [DESIGN.md](docs/DESIGN.md) |
| Ver o que mudou e quando | [historico-de-mudancas.md](docs/historico-de-mudancas.md) |

## 📄 Licença

[MIT](LICENSE). Projeto independente, sem afiliação nem endosso da Anthropic.
