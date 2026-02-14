# {{NAME}} — MCP Server

## Setup

```bash
npm install
npm run dev
```

## Tools

| Tool    | Descrição                         |
|---------|-----------------------------------|
| `hello` | Retorna uma saudação personalizada |

## Resources

| Resource | URI                          |
|----------|------------------------------|
| `status` | `server://{{NAME}}/status`   |

## Registro no Claude Code

Adicione ao seu `claude_desktop_config.json` ou `.claude/settings.json`:

```json
{
  "mcpServers": {
    "{{NAME}}": {
      "command": "node",
      "args": ["mcp-servers/{{NAME}}/src/index.js"]
    }
  }
}
```
