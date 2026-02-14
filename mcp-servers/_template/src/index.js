#!/usr/bin/env node
/**
 * MCP Server: {{NAME}}
 *
 * Este é um template de MCP server com stdio transport.
 * Adicione suas tools, resources e prompts abaixo.
 */

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';

const server = new McpServer({
  name: '{{NAME}}',
  version: '1.0.0',
});

// ── Tools ──────────────────────────────────────────────
// Ferramentas que o LLM pode chamar

server.tool(
  'hello',
  'Retorna uma saudação personalizada',
  {
    name: { type: 'string', description: 'Nome para saudação' },
  },
  async ({ name }) => {
    return {
      content: [{ type: 'text', text: `Olá, ${name}! Servidor {{NAME}} funcionando.` }],
    };
  }
);

// ── Resources ──────────────────────────────────────────
// Dados que o LLM pode ler

server.resource(
  'status',
  'server://{{NAME}}/status',
  async (uri) => {
    return {
      contents: [{
        uri: uri.href,
        mimeType: 'application/json',
        text: JSON.stringify({ status: 'online', timestamp: new Date().toISOString() }),
      }],
    };
  }
);

// ── Start ──────────────────────────────────────────────

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error(`[{{NAME}}] MCP Server running on stdio`);
}

main().catch(console.error);
