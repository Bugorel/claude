# Exemplo: MCP Server de Notas

Um MCP server que permite ao Claude criar, listar e buscar notas em arquivos locais.

## Criando

```bash
node tools/scaffold.js mcp-server notas
cd mcp-servers/notas
npm install
```

## Código: `mcp-servers/notas/src/index.js`

```javascript
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs';
import { resolve } from 'path';

const NOTAS_DIR = resolve(process.env.NOTAS_DIR || './data');
if (!existsSync(NOTAS_DIR)) mkdirSync(NOTAS_DIR, { recursive: true });

const server = new McpServer({
  name: 'notas',
  version: '1.0.0',
});

// Tool: Criar nota
server.tool(
  'criar_nota',
  'Cria uma nova nota com título e conteúdo',
  {
    titulo: { type: 'string', description: 'Título da nota' },
    conteudo: { type: 'string', description: 'Conteúdo da nota' },
    tags: { type: 'string', description: 'Tags separadas por vírgula (opcional)' },
  },
  async ({ titulo, conteudo, tags }) => {
    const slug = titulo.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const nota = {
      titulo,
      conteudo,
      tags: tags ? tags.split(',').map(t => t.trim()) : [],
      criadaEm: new Date().toISOString(),
    };
    const path = resolve(NOTAS_DIR, `${slug}.json`);
    writeFileSync(path, JSON.stringify(nota, null, 2));
    return { content: [{ type: 'text', text: `Nota "${titulo}" salva em ${path}` }] };
  }
);

// Tool: Listar notas
server.tool(
  'listar_notas',
  'Lista todas as notas salvas',
  {},
  async () => {
    const { readdirSync } = await import('fs');
    const files = readdirSync(NOTAS_DIR).filter(f => f.endsWith('.json'));
    const notas = files.map(f => {
      const nota = JSON.parse(readFileSync(resolve(NOTAS_DIR, f), 'utf-8'));
      return `- **${nota.titulo}** [${nota.tags.join(', ')}] (${nota.criadaEm.slice(0, 10)})`;
    });
    return {
      content: [{ type: 'text', text: notas.length ? notas.join('\n') : 'Nenhuma nota encontrada.' }],
    };
  }
);

// Tool: Buscar notas
server.tool(
  'buscar_nota',
  'Busca notas por título ou tag',
  { query: { type: 'string', description: 'Termo de busca' } },
  async ({ query }) => {
    const { readdirSync } = await import('fs');
    const files = readdirSync(NOTAS_DIR).filter(f => f.endsWith('.json'));
    const q = query.toLowerCase();

    const resultados = files
      .map(f => JSON.parse(readFileSync(resolve(NOTAS_DIR, f), 'utf-8')))
      .filter(n =>
        n.titulo.toLowerCase().includes(q) ||
        n.conteudo.toLowerCase().includes(q) ||
        n.tags.some(t => t.toLowerCase().includes(q))
      );

    if (!resultados.length) {
      return { content: [{ type: 'text', text: `Nenhuma nota encontrada para "${query}".` }] };
    }

    const text = resultados.map(n =>
      `### ${n.titulo}\n${n.conteudo}\n*Tags: ${n.tags.join(', ')}*`
    ).join('\n\n---\n\n');

    return { content: [{ type: 'text', text }] };
  }
);

// Resource: Nota individual
server.resource(
  'nota',
  'notas://nota/{slug}',
  async (uri) => {
    const slug = uri.pathname.split('/').pop();
    const path = resolve(NOTAS_DIR, `${slug}.json`);
    if (!existsSync(path)) {
      return { contents: [{ uri: uri.href, mimeType: 'text/plain', text: 'Nota não encontrada' }] };
    }
    const nota = readFileSync(path, 'utf-8');
    return { contents: [{ uri: uri.href, mimeType: 'application/json', text: nota }] };
  }
);

// Inicia o server
const transport = new StdioServerTransport();
await server.connect(transport);
console.error('🗒️ MCP Server Notas rodando via stdio');
```

## Registrando no Claude Desktop

Em `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "notas": {
      "command": "node",
      "args": ["D:/Documentos/Claude/mcp-servers/notas/src/index.js"],
      "env": {
        "NOTAS_DIR": "D:/Documentos/Claude/mcp-servers/notas/data"
      }
    }
  }
}
```

## Usando no Claude

```
Usuário: Crie uma nota sobre MCP servers com tags "mcp, protocolo, ia"
Claude: [usa criar_nota] ✅ Nota criada!

Usuário: Lista minhas notas
Claude: [usa listar_notas] Você tem 3 notas: ...

Usuário: Busca notas sobre protocolo
Claude: [usa buscar_nota] Encontrei 1 nota: ...
```
