# Guia: Criando um MCP Server

## O que é MCP?

Model Context Protocol é um protocolo aberto que permite conectar LLMs a
ferramentas, dados e recursos externos. Um MCP Server expõe:

- **Tools** — Funções que o LLM pode chamar
- **Resources** — Dados que o LLM pode ler
- **Prompts** — Templates de prompts reutilizáveis

## Passo a Passo

### 1. Crie o servidor

```bash
node tools/scaffold.js mcp-server meu-server
cd mcp-servers/meu-server
npm install
```

### 2. Adicione uma Tool

Em `src/index.js`:

```javascript
server.tool(
  'minha-tool',               // nome
  'Descrição da ferramenta',  // descrição
  {                           // schema dos parâmetros
    param1: { type: 'string', description: 'Primeiro parâmetro' },
  },
  async ({ param1 }) => {     // handler
    const resultado = await processarAlgo(param1);
    return {
      content: [{ type: 'text', text: resultado }],
    };
  }
);
```

### 3. Adicione um Resource

```javascript
server.resource(
  'meu-dado',
  'server://meu-server/dados',
  async (uri) => ({
    contents: [{
      uri: uri.href,
      mimeType: 'application/json',
      text: JSON.stringify({ chave: 'valor' }),
    }],
  })
);
```

### 4. Teste localmente

```bash
npm run dev
```

### 5. Registre no Claude Code

No arquivo de configuração do Claude Desktop ou em `.claude/settings.json`:

```json
{
  "mcpServers": {
    "meu-server": {
      "command": "node",
      "args": ["D:/Documentos/Claude/mcp-servers/meu-server/src/index.js"]
    }
  }
}
```

### 6. Valide

```bash
node tools/validate-mcp.js mcp-servers/meu-server
```

## Dicas

- Use `console.error()` para logs (stdout é reservado para comunicação MCP)
- Teste cada tool isoladamente antes de registrar
- Mantenha o README.md atualizado com a lista de tools/resources
