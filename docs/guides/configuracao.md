# Guia: Configuração do Workspace

## Arquivos de Configuração

O workspace usa 3 arquivos JSON em `config/` e um `.env` na raiz.

```
config/
├── settings.json         → Configurações gerais do workspace
├── llm-providers.json    → Definição dos providers de LLM
└── mcp-servers.json      → Registro de MCP servers
```

## 1. Variáveis de Ambiente (.env)

Contém segredos que não devem ser commitados:

```env
# Provider padrão
DEFAULT_PROVIDER=claude

# API Keys
ANTHROPIC_API_KEY=sk-ant-api03-...
OPENAI_API_KEY=sk-proj-...
GOOGLE_API_KEY=AIzaSy...

# Ollama (local)
OLLAMA_BASE_URL=http://localhost:11434

# Logging
LOG_LEVEL=info    # debug | info | warn | error
```

Para carregar no código:

```javascript
import { loadEnv } from './core/utils/index.js';
loadEnv(); // carrega .env e popula process.env
```

## 2. settings.json

Configurações gerais do workspace:

```json
{
  "workspace": {
    "name": "Claude Workspace",
    "version": "1.0.0",
    "language": "pt-BR"
  },
  "defaults": {
    "llmProvider": "claude",
    "logLevel": "info",
    "timeout": 30000,
    "maxRetries": 3
  },
  "scaffold": {
    "author": "Seu Nome",
    "license": "MIT",
    "defaultPackageManager": "npm"
  },
  "paths": {
    "projects": "./projects",
    "agents": "./agents",
    "skills": "./skills",
    "mcpServers": "./mcp-servers",
    "workflows": "./workflows"
  }
}
```

Campos editáveis:

| Campo                       | Descrição                            |
|----------------------------|--------------------------------------|
| `defaults.llmProvider`     | Provider usado quando não especificado |
| `defaults.logLevel`        | Nível de log (debug/info/warn/error)  |
| `defaults.timeout`         | Timeout padrão para chamadas (ms)     |
| `scaffold.author`          | Autor padrão nos package.json gerados |

## 3. llm-providers.json

Define os providers disponíveis e seus modelos:

```json
{
  "providers": {
    "claude": {
      "name": "Anthropic Claude",
      "type": "api",
      "baseUrl": "https://api.anthropic.com",
      "envKey": "ANTHROPIC_API_KEY",
      "defaultModel": "claude-sonnet-4-20250514",
      "models": ["claude-sonnet-4-20250514", "claude-opus-4-20250514"],
      "maxTokens": 8192,
      "supportsStreaming": true,
      "supportsTools": true,
      "supportsVision": true
    }
  },
  "defaultProvider": "claude"
}
```

Para adicionar um provider custom (ex: Azure OpenAI):

```json
"azure-openai": {
  "name": "Azure OpenAI",
  "type": "api",
  "baseUrl": "https://SEU_RESOURCE.openai.azure.com",
  "envKey": "AZURE_OPENAI_API_KEY",
  "defaultModel": "gpt-4o",
  "models": ["gpt-4o"],
  "maxTokens": 4096
}
```

## 4. mcp-servers.json

Registro de MCP servers para usar com Claude Code/Desktop:

```json
{
  "servers": {
    "meu-server": {
      "command": "node",
      "args": ["mcp-servers/meu-server/src/index.js"],
      "env": { "API_KEY": "..." },
      "enabled": true
    }
  }
}
```

Após registrar, adicione ao Claude Desktop (`claude_desktop_config.json`):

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

## 5. Claude Code (.claude/)

Configurações específicas do Claude Code:

```
.claude/
├── commands/
│   ├── scaffold.md          → /scaffold command
│   └── test-connections.md  → /test command
└── settings.json            → Permissões e config
```

Os arquivos em `commands/` viram slash commands no Claude Code.

## Checklist de Configuração

1. [ ] Copie `.env.example` para `.env`
2. [ ] Preencha as API keys dos providers que vai usar
3. [ ] Ajuste `DEFAULT_PROVIDER` no `.env`
4. [ ] Personalize `config/settings.json` (author, language)
5. [ ] Rode `node tools/test-llm.js` para validar conexões
6. [ ] (Opcional) Configure MCP servers em `config/mcp-servers.json`
