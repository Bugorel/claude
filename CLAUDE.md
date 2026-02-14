# CLAUDE.md — Instruções do Workspace

Este é o arquivo de instruções do projeto para o Claude Code.
O Claude Code lê este arquivo automaticamente ao entrar no workspace.

## Sobre este Workspace

Este é o **Claude Workspace** — um ambiente de desenvolvimento para criar projetos,
agentes de IA, skills, MCP servers e workflows de automação.

## Estrutura

- `config/` — Configurações globais (LLM providers, MCP servers, settings)
- `core/llm/` — Abstração unificada de LLMs (Claude, GPT, Gemini, Ollama)
- `core/utils/` — Utilitários compartilhados (env, logger, json)
- `projects/` — Projetos independentes
- `agents/` — Agentes autônomos com loop observe-think-act
- `skills/` — Skills reutilizáveis (SKILL.md + handler.js)
- `mcp-servers/` — MCP servers customizados
- `workflows/` — Pipelines de automação
- `tools/` — CLI: scaffold, test-llm, validate-mcp

## Convenções

- **ES Modules** (`import/export`) — todos os arquivos usam `"type": "module"`
- **Node.js >= 18** é obrigatório
- Pastas `_template/` contêm templates para scaffold
- API keys ficam no `.env` (nunca commitar)
- Configurações globais ficam em `config/`
- Nomes de pastas em `kebab-case`, código em `camelCase`

## Como criar novos componentes

```bash
node tools/scaffold.js project <nome>
node tools/scaffold.js agent <nome>
node tools/scaffold.js skill <nome>
node tools/scaffold.js mcp-server <nome>
node tools/scaffold.js workflow <nome>
```

## LLM Providers

Todos os providers compartilham a mesma interface via `core/llm/`:

```javascript
import { createProvider } from './core/llm/index.js';
const llm = createProvider('claude'); // ou 'openai', 'gemini', 'ollama'
const res = await llm.chat([{ role: 'user', content: 'Olá' }]);
```

## Ao criar código neste workspace

1. Use sempre imports relativos para o core
2. Carregue env com `loadEnv()` de `core/utils`
3. Use `createLogger()` em vez de `console.log` direto
4. Siga os templates existentes como referência
5. Adicione README.md em todo componente novo
