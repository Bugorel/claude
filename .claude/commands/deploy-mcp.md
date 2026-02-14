Registre e configure um MCP server para uso no Claude Desktop.

Pergunte ao usuário qual MCP server do workspace quer registrar.
Liste os disponíveis em `mcp-servers/` (excluindo _template).

Para o server escolhido:

1. Valide com `node tools/validate-mcp.js mcp-servers/<nome>`

2. Registre em `config/mcp-servers.json`:
```json
{
  "servers": {
    "<nome>": {
      "command": "node",
      "args": ["mcp-servers/<nome>/src/index.js"],
      "enabled": true
    }
  }
}
```

3. Gere o bloco JSON que o usuário deve adicionar ao Claude Desktop:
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

4. Explique onde colocar:
   - Windows: `%APPDATA%\Claude\claude_desktop_config.json`
   - Mac: `~/Library/Application Support/Claude/claude_desktop_config.json`

5. Instrua a reiniciar o Claude Desktop após configurar.
