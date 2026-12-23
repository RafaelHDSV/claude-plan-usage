<p align="center">
  <strong>claude-plan-usage</strong>
</p>

<p align="center">
  <strong>Your Claude plan usage always in view, right above the prompt.</strong><br />
  5-hour window, weekly limit, context, cost and cache, without typing <code>/usage</code>.
</p>

<p align="center">
  <img alt="Claude Code mod" src="https://img.shields.io/badge/Claude%20Code-mod-d97757" />
  <img alt="VS Code and Cursor, through the Claude Code extension" src="https://img.shields.io/badge/VS%20Code%20%7C%20Cursor-via%20Claude%20Code%20extension-007acc" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-JSX-3178c6" />
</p>

<p align="center"><a href="README.pt-BR.md">🇧🇷 Português</a> · 🇺🇸 English</p>

<p align="center">
  <img alt="The band open, sitting right above the prompt box: Session (5h), Week and Context with progress bars, plus session cost and prompt cache" src="assets/faixa-aberta.png" width="560" />
</p>

<p align="center">
  <img alt="The band closed, one line right above the prompt box: Session (5h) and Week with percentage and time to reset" src="assets/faixa-fechada.png" width="560" />
</p>

## 🤔 The problem

The Claude Code extension does not show how much of your plan you have already used. What exists is `/usage`, which opens a dialog on demand, and the status line only works in the terminal. If you work inside the editor, you find out about the limit when you hit it. This mod puts that number in a fixed band above the prompt box.

## ✨ What the band shows

| | What | Detail |
|---|---|---|
| ⏱️ | **5-hour window** | Percentage used and time until it resets |
| 📅 | **Weekly limit** | Percentage used and when it resets |
| 🧠 | **Context** | How much of the conversation's context window is filled |
| 💵 | **Session cost** | A dollar estimate, not the bill |
| 🔥 | **Prompt cache** | Whether it is warm or cold and when it expires |

Colors follow the theme: green below 50%, yellow from 50% to 80%, red above that. When a window crosses 80% and 90%, the mod shows a toast, once per window.

## 🧭 How it's used

1. Install the mod (below) and open a conversation in the extension.
2. Send a message: the limits only arrive after the first API response.
3. The band appears above the prompt. Click it to open the details, and click again to close.

## 📦 Install

**In the editor:** type `/plugin`, search the marketplace `RafaelHDSV/claude-plan-usage` and add it, then go to the plugins list, search `plan-usage` and install it. Send a message: the band shows up after the first response.

**From a shell:**

```bash
claude plugin marketplace add RafaelHDSV/claude-plan-usage
claude plugin install plan-usage@plan-usage-marketplace
```

Both paths were tested (version 0.1.1, user scope).

## 🚀 Run it

You need: a Claude Code extension that supports mods (tested on 2.1.355, in Cursor) and a claude.ai subscription. Without a subscription, Claude Code does not report plan limits.

```powershell
# Points the session's mods folder at this repository
New-Item -ItemType Junction `
  -Path "$HOME\.claude\dev-mods\<session-id>\claude-plan-usage" `
  -Target "<path>\claude-plan-usage"
```

Claude Code loads mods from `~/.claude/dev-mods/<session-id>/` and reloads the mod by itself when a file changes. The id changes with every new session, so the junction has to be created again. The mods documentation also mentions `claude --plugin-dir <folder>` and the `CLAUDE_CODE_PLUGIN_DIRS` variable; I did not test those two paths.

## ⚙️ Settings

At the top of [`hooks/register.tsx`](hooks/register.tsx):

| Constant | What it does | Default |
|---|---|---|
| `MIN_SHOW` | Only shows the band when some window passes this percentage | `0` (always) |
| `ALERTS` | Percentages that trigger the toast | `[80, 90]` |

## ⚠️ Known limits

- **Only the header is clickable.** In VS Code and Cursor, a button with boxes inside is drawn as plain text, so the whole card cannot be a button without losing colors and alignment.
- **The band sits above the prompt**, not below. The extension offers no place below it.
- **The "From the plan-usage plugin" label** is drawn by the extension; the mod cannot remove it.

## 🧪 Validate

Use the Claude Code binary that ships with the extension. The `claude` on your `PATH` may be older and not know about mods.

```text
<extension-folder>\resources\native-binary\claude.exe plugin validate .
```

## 📚 Documentation

The docs in [`docs/`](docs/context.md) are written in Portuguese.

| To | Read |
|---|---|
| Get the overview and the index | [context.md](docs/context.md) |
| See what the band shows and what it does not do | [especificacao.md](docs/especificacao.md) |
| Understand events, state and how the mod loads | [arquitetura.md](docs/arquitetura.md) |
| Install, validate and debug | [ambiente-e-operacao.md](docs/ambiente-e-operacao.md) |
| Know what the mod reads (and does not) | [seguranca.md](docs/seguranca.md) |
| Change colors, grid or layout | [DESIGN.md](docs/DESIGN.md) |
| See what changed and when | [historico-de-mudancas.md](docs/historico-de-mudancas.md) |

## 📄 License

[MIT](LICENSE). This project is independent and is not affiliated with or endorsed by Anthropic.
