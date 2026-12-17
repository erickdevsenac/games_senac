# Senac Games · Ponta Porã

**Aprender, brincar, descobrir e criar novas oportunidades!**

Base didática do Portal de Jogos Interativos. As oito páginas já se conectam. Dados, cores e tipografia são provisórios. A turma vai implementar os frames, os jogos e os conteúdos oficiais. Não há cadastro, coleta de dados nem matrícula real nesta versão.

## Primeira aula

1. Abra **Code → Codespaces** e crie um ambiente a partir da main. Aguarde a instalação do OpenCode 1.19.6. Sem Codespaces, use Node.js 22 e, se quiser o agente, instale `npm install -g opencode-ai@1.19.6`.
2. No terminal, execute `npm test` e depois `npm start`. Abra a porta **8080** em Ports, mantendo a visibilidade privada. Localmente use http://127.0.0.1:8080. Para encerrar, pressione Ctrl+C.
3. Reserve seu cartão no Trello. O professor compartilha os links do quadro e do Figma com a equipe. O módulo 01 entrega tokens e estilos globais em um primeiro PR. Os demais podem estudar os frames enquanto aguardam o merge.
4. Em outro terminal, com o diretório limpo, atualize a base e crie somente sua branch. Exemplo para o módulo 02:

```sh
git switch main
git pull --ff-only origin main
git switch -c feat/galeria
```

| Módulo | Branch | Arquivos |
|---|---|---|
| 01 · Base e Home | feat/home | index.html, css/tokens.css, css/global.css, css/home.css |
| 02 · Galeria e Categorias | feat/galeria | galeria.html, categorias.html, css/galeria.css |
| 03 · Jogo | feat/jogo | jogo.html, jogar.html, css/jogo.css |
| 04 · Cursos | feat/cursos | cursos.html, css/cursos.css |
| 05 · Institucional | feat/institucional | sobre.html, contato.html, css/institucional.css |

Combine alterações em js/main.js e no menu das oito páginas com o professor. Com quatro alunos, agrupe 04 e 05. Com três, uma pessoa assume 01, 04 e 05. Mantenha um PR por módulo.

## Figma e OpenCode

O adaptador local deste projeto usa a API REST de leitura do Figma. Expõe apenas **ler_frame** por MCP. Ele restringe o arquivo pelo identificador do protótipo, retorna até 60 camadas em quatro níveis e não baixa imagens. Não é o servidor remoto oficial do Figma.

- Use uma conta com acesso ao protótipo. Em **GitHub → Settings → Codespaces → Secrets**, crie um secret pessoal chamado `FIGMA_API_KEY` com um token Figma de curta duração e escopo `file_content:read`. Selecione apenas este repositório. Reinicie o Codespace. Nunca compartilhe um token do professor com alunos. Não abra branches não revisadas com segredos ativos.
- Execute `opencode mcp list`. A conexão local deve aparecer como figma. Só uma consulta ao frame confirma acesso à API. Abra `opencode` na raiz e escolha um modelo explicitamente gratuito em `/models`. Use apenas conteúdo autorizado para o provedor. Não use aprovação automática.
- No Figma, selecione o frame e copie o link da seleção com node-id. Envie apenas um frame por vez. Se não tiver token ou cota, use medidas e cores conferidas manualmente no Figma. O site funciona sem o agente.

> Leia AGENTS.md. Estou no módulo 02. Use ler_frame com [LINK DA SELEÇÃO]. Resuma a hierarquia e as medidas antes de editar. Implemente apenas a galeria em HTML semântico e CSS mobile-first. Reutilize os tokens. Explique cada alteração e indique como testar. Peça autorização para mudar arquivos comuns.

## Entrega

Teste em celular e desktop. Confira Tab, Escape, contraste, textos alternativos, toque e ausência de rolagem horizontal. Teste a navegação até jogar.html por dois caminhos em até três interações. O menu móvel pode exigir um toque extra, então mantenha uma chamada direta para jogos na Home. Registre tempo e condições de carregamento, com meta de até 3 s.

```sh
npm test
git status --short
git diff
git add galeria.html categorias.html css/galeria.css
git diff --cached
git commit -m "feat: implementa galeria e categorias"
git push -u origin feat/galeria
```

Abra o Pull Request para main. Inclua link e evidências no cartão, mova para revisão e aguarde o merge antes de concluir.
