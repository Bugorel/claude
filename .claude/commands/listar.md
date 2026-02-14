Liste todos os componentes do workspace.

Percorra cada diretório e mostre os componentes existentes (excluindo _template e examples):

- `projects/` → Lista de projetos
- `agents/` → Lista de agentes
- `skills/` → Lista de skills
- `mcp-servers/` → Lista de MCP servers
- `workflows/` → Lista de workflows

Para cada componente encontrado, leia o `package.json` ou `README.md` e extraia:
- Nome
- Descrição (primeira linha do README ou campo description do package.json)

Formate como tabela agrupada por tipo. Se um diretório estiver vazio (só tem _template),
indique "nenhum criado ainda" e sugira o comando para criar.
