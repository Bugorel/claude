Crie um novo MCP server no workspace.

Pergunte ao usuário:
1. **Nome do server** (kebab-case)
2. **Descrição** — o que o server expõe
3. **Tools** — lista de ferramentas que o server deve ter (nome + o que faz)
4. **Resources** (opcional) — dados que o server disponibiliza

Execute o scaffold:
```bash
node tools/scaffold.js mcp-server <nome>
cd mcp-servers/<nome>
npm install
```

Depois edite `src/index.js`:
- Importe `McpServer` e `StdioServerTransport` do SDK
- Implemente cada tool com `server.tool(nome, descricao, schema, handler)`
- Implemente resources com `server.resource()` se aplicável
- Use `console.error()` para logs (stdout é reservado para MCP)
- Conecte com `new StdioServerTransport()` e `server.connect(transport)`

Após criar, registre em `config/mcp-servers.json` e explique ao usuário
como adicionar ao Claude Desktop (`claude_desktop_config.json`):

```json
{
  "mcpServers": {
    "<nome>": {
      "command": "node",
      "args": ["E:/Claude/mcp-servers/<nome>/src/index.js"]
    }
  }
}
```

Valide com: `node tools/validate-mcp.js mcp-servers/<nome>`
