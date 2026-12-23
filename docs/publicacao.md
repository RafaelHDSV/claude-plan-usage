# Publicação

> **Para que serve:** passo a passo para publicar o mod `plan-usage` depois, por três caminhos, e o que decidir antes.
> **Fonte da verdade:** `.claude-plugin/plugin.json` e a documentação de mods do Claude Code (seção de compartilhamento). Nada aqui foi executado ainda: é um roteiro.
> **Relacionados:** [context](context.md) · [ambiente-e-operacao](ambiente-e-operacao.md) · [seguranca](seguranca.md)

O mod **não é uma extensão do VS Code**. Ele não vai para o Marketplace do VS Code nem para o Open VSX (a loja do Cursor): essas lojas aceitam só extensões do editor. Um mod se distribui como plugin do Claude Code.

## Decidir antes de publicar

| Decisão | Por quê | Estado |
|---|---|---|
| **Licença** | Sem licença, ninguém pode legalmente usar ou copiar o código. O validador do diretório de plugins recusa sem ela | MIT (`LICENSE` e `license` no `plugin.json`), 23/12/2026 |
| **Autor** | Campo `author` do `plugin.json`; aparece na listagem | Rafael Vieira (também `owner` do `marketplace.json`) |
| **Nome do repositório** | Pode ser `claude-plan-usage`; o prefixo `claude-` só é proibido no nome do plugin. Vale uma linha no README dizendo que o projeto não é afiliado à Anthropic | `RafaelHDSV/claude-plan-usage` (já existe, privado); a linha de não afiliação entrou nos dois READMEs |
| **Público ou privado** | Público: qualquer um instala. Privado: só quem for convidado no GitHub | Hoje privado; tornar público é decisão e ação sua |
| **Ícone** (opcional) | Só o diretório de plugins da Anthropic usa; PNG quadrado de 512 a 2048 px em `.claude-plugin/icon.png` | Removido em 23/12/2026: o diretório não será usado. O validador volta a avisar `ICON_MISSING`, sem bloquear |

O nome do plugin segue `plan-usage`. Prefixos reservados (`claude-`, `anthropic-`, `anthropics-`, `cc-plugin-`) e nomes como `claude` ou `claude-code` são recusados pelo validador.

## Conferir antes de qualquer caminho

1. `claude plugin validate .` com o binário da extensão ([ambiente-e-operacao](ambiente-e-operacao.md)), sem erros.
2. Nenhum segredo no repositório. Hoje não há `.env` nem credencial, e o mod não lê arquivos do usuário ([seguranca](seguranca.md)).
3. A captura em `assets/faixa-aberta.png` só mostra a faixa. Se for trocada, olhe a imagem antes de commitar: não pode aparecer conversa, nome de projeto nem dado pessoal.
4. `.claude-plugin/types/` não vai para o repositório: o Claude Code já escreve um `.gitignore` nessa pasta. O `tsconfig.json` da raiz fica.
5. O repositório precisa nascer numa pasta **fora** de qualquer repositório git existente, sem histórico. Esta pasta está em `repos/`, que não é um repositório.

## Caminho 1 — repositório do GitHub como marketplace

Serve para quem está fora da sua organização.

1. Crie `.claude-plugin/marketplace.json` na raiz do mod, ao lado do `plugin.json`:

   ```json
   {
     "name": "plan-usage-marketplace",
     "owner": { "name": "<seu nome>" },
     "plugins": [{ "name": "plan-usage", "source": "./" }]
   }
   ```

2. Defina a licença (arquivo `LICENSE` ou campo `license` no `plugin.json`) e o `author`.
3. Rode a validação de novo; ela lê o marketplace, o manifesto e os hooks de uma vez.
4. Crie o repositório no GitHub (público ou privado), **vazio, sem README nem licença**, e faça o primeiro push da pasta do mod. Criar o repositório e dar push são ações suas: o hub deste workspace proíbe que o agente faça isso sem autorização explícita.
5. Coloque no README a linha de instalação, em bloco de código:

   ```text
   claude plugin marketplace add <dono>/<repositório>
   claude plugin install plan-usage@plan-usage-marketplace
   ```

   Os dois comandos foram testados a partir de um shell, com o binário da extensão, em 23/12/2026 (repositório público). A forma `plugin install plan-usage --marketplace <dono>/<repo>` não foi testada e não deve ir para o README. Na extensão, `/plugin` também funcionou em 23/12/2026: pesquisar o marketplace `<dono>/<repositório>` e adicioná-lo, depois pesquisar `plan-usage` na lista de plugins e instalar.

## Caminho 2 — biblioteca da organização no claude.ai

Serve para a equipe da AGX.

1. Peça ao Claude Code para publicar o mod na biblioteca da organização. A ferramenta mostra todos os arquivos que serão enviados e não envia nada antes do seu sim.
2. Confira a lista de arquivos (sem `.claude-plugin/types/`, sem arquivos gerados).
3. Compartilhe o link da biblioteca com a equipe.

## Caminho 3 — diretório de plugins da Anthropic

O validador já lista o que o diretório exige. Hoje faltam:

- **Licença** (erro que bloqueia a submissão).
- **Ícone** (aviso).
- **Autor** no manifesto (aviso).

Não sei como é o processo de aceitação nem os prazos; confira a documentação do diretório antes de tentar. Este caminho só faz sentido depois de o Caminho 1 estar funcionando.

## Depois de publicar

- Instale a partir do marketplace em uma sessão limpa e confirme que a faixa aparece depois da primeira resposta.
- Atualização: aumente `version` no `plugin.json`, faça o push e peça `claude plugin update plan-usage`, seguido de `/reload-plugins`.
- Registre a publicação em [historico-de-mudancas](historico-de-mudancas.md).
