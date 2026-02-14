# CLAUDE.md — Instruções do Workspace

Este é o **Claude Workspace** — seu ambiente completo de desenvolvimento com IA.
Você (Claude Code) é a interface principal. O usuário conversa com você no terminal
para criar, editar, testar e gerenciar tudo neste workspace.

## Seu Papel

Você é o **assistente de desenvolvimento deste workspace**. Quando o usuário pedir algo:

1. **Criar componentes** → Use os templates em `_template/` ou crie do zero
2. **Editar código** → Edite arquivos diretamente
3. **Rodar comandos** → Execute via bash (node, npm, etc.)
4. **Explicar** → Use a documentação em `docs/` como referência
5. **Configurar** → Edite arquivos em `config/` e `.env`

Sempre que criar algo novo, adicione um README.md explicando o que é.

## Estrutura do Workspace

```
E:\Claude\
├── .claude/         → Seus comandos e configurações
├── config/          → Configurações globais (LLMs, MCP, settings)
├── core/            → Bibliotecas compartilhadas
│   ├── llm/         → Providers unificados (Claude, GPT, Gemini, Ollama)
│   ├── mcp/         → Utilitários MCP
│   └── utils/       → loadEnv, createLogger, loadJson
├── projects/        → Projetos independentes (apps, APIs, etc.)
├── agents/          → Agentes autônomos (observe-think-act)
├── skills/          → Skills reutilizáveis (prompt + handler)
├── mcp-servers/     → Servidores MCP para Claude Code/Desktop
├── workflows/       → Pipelines de automação multi-step
├── tools/           → Scripts CLI (scaffold, test-llm, validate-mcp)
├── docs/            → Documentação completa
│   ├── guides/      → Guias passo a passo
│   ├── api-reference/ → Referência técnica do core
│   └── examples/    → Exemplos práticos completos
└── tests/           → Testes globais
```

## Convenções Obrigatórias

- **ES Modules** (`import/export`) — `"type": "module"` em todo package.json
- **Node.js >= 18**
- Nomes de pastas: `kebab-case` (ex: `meu-projeto`)
- Nomes no código: `camelCase` (ex: `createProvider`)
- API keys: apenas no `.env` (nunca hardcode, nunca commitar)
- Cada componente tem seu próprio `package.json` e `README.md`
- Templates ficam em `_template/` dentro de cada seção

## Como Criar Componentes

### Via scaffold (recomendado)
```bash
node tools/scaffold.js project <nome>
node tools/scaffold.js agent <nome>
node tools/scaffold.js skill <nome>
node tools/scaffold.js mcp-server <nome>
node tools/scaffold.js workflow <nome>
```

### Manualmente (para casos customizados)
Quando o scaffold não atender, crie a estrutura manualmente seguindo os
templates em `_template/` como referência. Sempre inclua:
- `package.json` com `"type": "module"`
- `README.md` descrevendo o componente
- Imports relativos para o core (`../../core/llm/index.js`)

## Core: LLM Providers

API unificada para todos os providers:

```javascript
import { createProvider } from '../../core/llm/index.js';
import { loadEnv } from '../../core/utils/index.js';

loadEnv();

const llm = createProvider('claude');  // ou 'openai', 'gemini', 'ollama'
const res = await llm.chat([
  { role: 'system', content: 'Instruções...' },
  { role: 'user', content: 'Pergunta' },
]);
console.log(res.text);
```

Métodos disponíveis: `chat()`, `stream()`, `embed()`, `testConnection()`

## Core: Utilitários

```javascript
import { loadEnv, createLogger, loadJson } from '../../core/utils/index.js';

loadEnv();                              // carrega .env
const log = createLogger('meu-mod');    // logger com níveis
const cfg = loadJson('./config.json');  // parse seguro de JSON
```

## Ao Criar Código

1. Sempre use imports relativos para o core
2. Chame `loadEnv()` no início de todo entry point
3. Use `createLogger()` em vez de `console.log` direto
4. Trate erros com try/catch (APIs podem falhar)
5. Siga os templates existentes como referência
6. Documente com JSDoc nos exports públicos

## Ao Criar MCP Servers

- Use `@modelcontextprotocol/sdk` como dependência
- Transport: `StdioServerTransport` (padrão para Claude Code/Desktop)
- Logs vão para `console.error()` (stdout é reservado para MCP)
- Registre no `config/mcp-servers.json` após criar
- Teste com `node tools/validate-mcp.js mcp-servers/<nome>`

## Documentação de Referência

Quando precisar de detalhes, consulte:
- `docs/guides/` → Guias passo a passo para cada tipo de componente
- `docs/api-reference/` → Referência técnica do core (providers, utils, CLI)
- `docs/examples/` → Exemplos completos funcionais
