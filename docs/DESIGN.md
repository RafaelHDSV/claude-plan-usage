# DESIGN

> **Para que serve:** cores, grade e padrões da faixa de uso.
> **Fonte da verdade:** `hooks/register.tsx` (`tone`, `SEPARADOR`, o cálculo de `gap`/`nameWidth`/`barWidth` e as árvores `header` e `rows`); este arquivo descreve a intenção.
> **Relacionados:** [especificacao](especificacao.md) · [arquitetura](arquitetura.md)

Última atualização: 2026-12-22.

## Direção

**Tese:** uma linha discreta que não rouba o foco do prompt, e que se abre em uma tabela alinhada quando a pessoa quer os números.

| Campo | Valor |
|-------|-------|
| Público | Quem usa o Claude Code dentro do editor, o dia todo |
| Trabalho da UI | Mostrar o quanto falta para o limite, sem pedir atenção |
| Tom | Seco, em inglês, sem enfeite |

## Anti-defaults

- **Cores fixas em hex:** o verde e o amarelo escolhidos antes tinham contraste ruim no tema claro. Só cores do tema.
- **`Box` dentro de `Button`:** no VS Code vira só texto (sublinhado, sem cor). O botão só tem `Text`.
- **Alinhar com fonte mono e espaços:** testado e descartado; ficou tudo azul de link e desalinhado. O alinhamento vem de `Box` com larguras mínimas.
- **Barra grossa:** ocupava linhas demais. A barra é fina (0,3 de altura fora do terminal).
- **Card inteiro clicável:** não é possível sem perder cor e layout; só o cabeçalho clica.

## Cor

| Token do tema | Quando | Papel |
|---|---|---|
| `success` | abaixo de 50% | uso confortável |
| `warning` | de 50% a menos de 80% | atenção |
| `error` | a partir de 80% | perto do limite |
| `promptBorder` | sempre (fora do terminal) | trilho da barra |
| `userMessageBackground` | sempre (terminal) | trilho da barra |

Texto de nome e complemento usa `dimColor`; valores usam a cor do nível, em negrito.

## Grade da faixa aberta

Todas as linhas usam as mesmas colunas, na ordem **nome · valor · barra · complemento**:

| Coluna | Largura mínima (chat largo) | Conteúdo |
|---|---|---|
| Nome | 20 | `Session (5h)`, `Week`, `Context`, `Session cost`, `Prompt cache` |
| Valor | 8 | porcentagem, custo ou estado do cache |
| Barra | 22 | só em sessão, semana e contexto; vazia nas demais |
| Complemento | livre | reset, tokens, estimativa, expiração |

**Chat estreito:** a linha nunca quebra. Quando o maior complemento não cabe em `bodyColumns`, encolhem nesta ordem: espaço entre colunas (`md` → 1), coluna do nome (20 → 13), barra (22 → 8). Se ainda faltar espaço, o complemento é cortado com reticências. A coluna do valor cresce com o maior valor (um custo de 9 caracteres não desalinha a grade).

Linhas separadas por `marginTop` de 0,3. Alinhamento vertical ao centro (`alignItems="center"`) para a barra ficar na altura do texto.

## Padrões de UI

- **Cabeçalho:** `Button` plain só com `Text`: `Rótulo NN% · tempo`, separados por `│`, e `▸`/`▾` no fim. Espaços sem quebra (U+00A0) mantêm o espaçamento, que o botão colapsa.
- **Barra:** `Box` de largura definida pela grade (8 a 22) sobre trilho, com um `Box` filho de largura em porcentagem (mínimo 2%) na cor do nível. No terminal a altura é 1; nos demais, 0,3.
- **Datas:** `today at`, `tomorrow at`, ou `Thu, Dec 25 at 12:00 AM`, no horário local, em inglês.

## Interação, loading e erro

- **Clicável:** o cabeçalho é um `Button`; o hover e o foco são da extensão.
- **Espera:** sem dado ainda, a faixa não aparece; não há spinner.
- **Erro:** a consulta a `$.session.usage()` é protegida por `try/catch`; em falha, a faixa some em vez de mostrar erro.
