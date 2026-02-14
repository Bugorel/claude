# 🏗️ Arquitetura do Claude Workspace

> Como o workspace funciona por dentro e como os componentes se conectam.

---

## Visão Geral

O Claude Workspace é organizado em **camadas**:

```
┌─────────────────────────────────────────┐
│  Interface (Claude Code / CLI)          │
├─────────────────────────────────────────┤
│  Components (Projects, Agents, Skills)  │
├─────────────────────────────────────────┤
│  Core (LLM Abstraction, Utils, MCP)     │
├─────────────────────────────────────────┤
│  External (Claude API, OpenAI, Ollama)  │
└─────────────────────────────────────────┘
```

---

## 📁 Estrutura de Diretórios

```
Claude/
├── .claude/              # Configurações do Claude Code
│   ├── commands/         # Slash commands (/scaffold, /run-llm, etc.)
│   └── settings.json     # Settings do workspace
│
├── config/               # Configurações globais
│   ├── llm-providers.json     # Configs de cada provider
│   ├── mcp-servers.json       # Registry de MCP servers
│   └── workspace-settings.json # Settings gerais
│
├── core/                 # Bibliotecas compartilhadas
│   ├── llm/              # Abstração unificada de LLMs
│   │   ├── index.js              # createProvider()
│   │   ├── base-provider.js      # Classe base
│   │   ├── claude-provider.js    # Implementação Claude
│   │   ├── openai-provider.js    # Implementação OpenAI
│   │   ├── gemini-provider.js    # Implementação Gemini
│   │   └── ollama-provider.js    # Implementação Ollama
│   │
│   ├── mcp/              # Utilitários MCP
│   │   ├── templates/            # Templates de MCP servers
│   │   └── client-helpers.js     # Helpers para clientes MCP
│   │
│   └── utils/            # Funções auxiliares
│       ├── index.js              # loadEnv, createLogger, loadJson
│       └── ...
│
├── projects/             # Projetos independentes
│   ├── _template/        # Template base para novos projetos
│   └── [seus-projetos]/
│
├── agents/               # Agentes autônomos
│   ├── _template/        # Template base para novos agentes
│   └── [seus-agentes]/
│
├── skills/               # Skills reutilizáveis
│   ├── _template/        # Template base para novas skills
│   ├── run-llm/          # Skill: executar prompts em qualquer LLM
│   └── [suas-skills]/
│
├── mcp-servers/          # MCP Servers
│   ├── _template/        # Template base para novos servers
│   └── [seus-servers]/
│
├── workflows/            # Pipelines de automação
│   ├── _template/        # Template base para novos workflows
│   └── [seus-workflows]/
│
├── tools/                # Scripts CLI
│   ├── scaffold.js       # Criar novos componentes
│   ├── test-llm.js       # Testar conexões LLM
│   └── validate-mcp.js   # Validar MCP servers
│
├── docs/                 # Documentação
│   ├── guides/           # Guias passo a passo
│   ├── api-reference/    # Referência técnica
│   └── examples/         # Exemplos práticos
│
└── tests/                # Testes globais
```

---

## 🔌 Core: LLM Abstraction

A camada `core/llm/` fornece uma **API unificada** para todos os providers:

### Arquitetura

```javascript
// Interface unificada
export function createProvider(name, config) {
  switch (name) {
    case 'claude': return new ClaudeProvider(config);
    case 'openai': return new OpenAIProvider(config);
    case 'gemini': return new GeminiProvider(config);
    case 'ollama': return new OllamaProvider(config);
    default: throw new Error(`Provider desconhecido: ${name}`);
  }
}

// Todos os providers estendem BaseLLMProvider
class BaseLLMProvider {
  async chat(messages, options) { throw new Error('Not implemented'); }
  async stream(messages, options) { throw new Error('Not implemented'); }
  async embed(text, options) { throw new Error('Not implemented'); }
  async testConnection() { throw new Error('Not implemented'); }
}
```

### Implementações

Cada provider implementa a interface base:

```javascript
// claude-provider.js
export class ClaudeProvider extends BaseLLMProvider {
  async chat(messages, options = {}) {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'x-api-key': this.apiKey,
        'anthropic-version': '2023-06-01',
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        model: options.model || this.model,
        messages,
        max_tokens: options.maxTokens || this.maxTokens,
      }),
    });
    // ...
    return { text, usage, model, raw };
  }
}
```

### Benefícios

- ✅ **Troca fácil**: Mude de Claude para GPT mudando 1 linha
- ✅ **Consistência**: Mesma API para todos os providers
- ✅ **Testabilidade**: Mock de providers para testes
- ✅ **Extensibilidade**: Adicione novos providers facilmente

---

## 🧩 Componentes

### Projects

Projetos são **aplicações independentes** com:
- Próprio `package.json`
- Dependências isoladas
- Acesso ao `core/` via imports relativos
- Configuração local (`.env.local`)

**Estrutura:**
```
projects/meu-app/
├── package.json
├── index.js
├── .env.local (opcional)
└── README.md
```

### Agents

Agentes são **programas autônomos** com loop observe-think-act:

```javascript
class Agent {
  async run() {
    while (true) {
      const observation = await this.observe();  // Entrada
      const thought = await this.think(observation); // LLM decide
      const action = await this.act(thought);    // Executa
      if (action.done) break;
    }
  }
}
```

**Características:**
- Loop de decisão autônomo
- Sistema de ferramentas plugável
- Memória de conversação
- Escolha de LLM provider

### Skills

Skills são **blocos reutilizáveis** de prompt + handler:

```
skills/minha-skill/
├── SKILL.md      # Instruções (system prompt)
├── handler.js    # Lógica de execução
└── README.md
```

**Uso:**
```javascript
import { execute } from './skills/minha-skill/handler.js';
const result = await execute(input, { provider: 'ollama' });
```

### MCP Servers

MCP Servers **estendem o Claude Code/Desktop** com novas ferramentas:

```javascript
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';

const server = new Server({ name: 'meu-server', version: '1.0.0' });

server.setRequestHandler('tools/list', async () => ({
  tools: [{ name: 'ferramenta', description: '...', inputSchema: {...} }],
}));

server.setRequestHandler('tools/call', async (request) => {
  const { name, arguments: args } = request.params;
  // Executa a ferramenta...
  return { content: [{ type: 'text', text: resultado }] };
});

const transport = new StdioServerTransport();
await server.connect(transport);
```

**Características:**
- Comunicação via stdio (MCP spec)
- Registro em `config/mcp-servers.json`
- Integração com Claude Desktop
- Logs via `console.error()` (stdout é MCP)

### Workflows

Workflows são **pipelines** que encadeiam múltiplos steps:

```javascript
const workflow = {
  steps: [
    { name: 'fetch', handler: fetchDataHandler },
    { name: 'process', handler: processHandler, provider: 'ollama' },
    { name: 'summarize', handler: summarizeHandler, provider: 'claude' },
  ],
};

// Output de um step vira input do próximo
const result = await runWorkflow(workflow, initialInput);
```

**Use cases:**
- Comparar respostas de múltiplos LLMs
- Pipeline de processamento de dados
- Análise em múltiplas etapas

---

## 🛠️ Tools (Scripts CLI)

### scaffold.js

Cria novos componentes a partir de templates:

```bash
node tools/scaffold.js <tipo> <nome>
```

**Fluxo:**
1. Valida tipo e nome
2. Copia `<tipo>/_template/` para `<tipo>/<nome>/`
3. Substitui placeholders (`{{NAME}}` → nome)
4. Mostra mensagem de sucesso

### test-llm.js

Testa conexão com todos os providers:

```bash
node tools/test-llm.js [--provider <nome>]
```

**Fluxo:**
1. Lê `.env` e `config/llm-providers.json`
2. Para cada provider, chama `testConnection()`
3. Mostra status (✅ ou ❌) com latência

### validate-mcp.js

Valida um MCP server:

```bash
node tools/validate-mcp.js <caminho>
```

**Validações:**
- Estrutura de diretórios
- `package.json` válido
- `server.js` existe
- Imports corretos

---

## 🔄 Fluxo de Dados

### Exemplo: Executando /run-llm

```
1. Usuário: /run-llm "Explique X" --provider ollama

2. Claude Code → skills/run-llm/handler.js
   ↓
3. handler.js → core/llm/index.js → createProvider('ollama')
   ↓
4. OllamaProvider → http://localhost:11434/api/chat
   ↓
5. Ollama (local) → Processa prompt → Retorna resposta
   ↓
6. handler.js → Formata resultado → Retorna para Claude Code
   ↓
7. Claude Code → Mostra ao usuário
```

### Exemplo: Projeto usando LLM

```
1. projeto/index.js:
   import { createProvider } from '../../core/llm/index.js';

2. core/llm/index.js:
   export function createProvider(name) { ... }

3. core/llm/claude-provider.js:
   class ClaudeProvider extends BaseLLMProvider { ... }

4. ClaudeProvider.chat() → API Anthropic

5. API retorna → ClaudeProvider normaliza → projeto recebe
```

---

## 🔐 Segurança e Configuração

### Variáveis de Ambiente

**Hierarquia (ordem de precedência):**
1. `.env.local` (projeto específico)
2. `.env` (workspace global)
3. Variáveis de ambiente do sistema

### API Keys

- ✅ Sempre no `.env` (nunca hardcode)
- ✅ `.env` está no `.gitignore`
- ✅ Exemplo em `.env.example` (sem keys reais)
- ✅ Carregadas via `loadEnv()` do core/utils

### Configurações

```
config/
├── llm-providers.json      # Modelos padrão, rate limits
├── mcp-servers.json        # Registry de MCP servers instalados
└── workspace-settings.json # Configs gerais do workspace
```

---

## 📊 Diagrama de Dependências

```
┌─────────────────────────────────────────────┐
│               .claude/commands              │
│         (/scaffold, /run-llm, etc.)         │
└──────────────────┬──────────────────────────┘
                   │
       ┌───────────┴──────────┬────────────────────┐
       │                      │                    │
┌──────▼────────┐  ┌──────────▼────────┐  ┌───────▼──────┐
│   Projects    │  │     Agents        │  │    Skills    │
│               │  │                   │  │              │
│ Usa core/llm  │  │  Usa core/llm     │  │ Usa core/llm │
└──────┬────────┘  └──────────┬────────┘  └───────┬──────┘
       │                      │                    │
       └───────────┬──────────┴────────────────────┘
                   │
          ┌────────▼─────────┐
          │    core/llm/     │
          │  createProvider  │
          │                  │
          │  - Claude        │
          │  - OpenAI        │
          │  - Gemini        │
          │  - Ollama        │
          └────────┬─────────┘
                   │
     ┌─────────────┼─────────────┬────────────┐
     │             │             │            │
┌────▼───┐  ┌──────▼────┐  ┌─────▼────┐  ┌───▼────┐
│ Claude │  │  OpenAI   │  │  Gemini  │  │ Ollama │
│  API   │  │    API    │  │   API    │  │ Local  │
└────────┘  └───────────┘  └──────────┘  └────────┘
```

---

## 🚀 Extensibilidade

### Adicionar Novo Provider

1. Crie `core/llm/novo-provider.js`:
```javascript
import { BaseLLMProvider } from './base-provider.js';

export class NovoProvider extends BaseLLMProvider {
  constructor(config = {}) {
    super({ name: 'novo', model: '...', apiKey: '...' });
  }

  async chat(messages, options = {}) {
    // Implementação específica
  }
}
```

2. Adicione em `core/llm/index.js`:
```javascript
import { NovoProvider } from './novo-provider.js';

export function createProvider(name, config) {
  // ...
  case 'novo': return new NovoProvider(config);
  // ...
}
```

3. Atualize `.env.example`:
```env
NOVO_API_KEY=...
```

### Adicionar Novo Componente

1. Crie template em `novo-tipo/_template/`
2. Adicione tipo em `tools/scaffold.js`:
```javascript
const TYPES = {
  // ...
  'novo-tipo': { template: 'novo-tipo/_template', dest: 'novo-tipo' },
};
```

3. Documente em `docs/guides/criando-novo-tipo.md`

---

## 📈 Performance e Otimização

### Estratégias

1. **Use Ollama para tarefas simples**
   - Latência: ~30-100ms (local)
   - Custo: R$ 0,00
   - Ideal: documentação, análise básica

2. **Reserve Claude/GPT para complexidade**
   - Latência: ~1-3s (API)
   - Custo: $0.003-0.015 por 1K tokens
   - Ideal: raciocínio, refatoração complexa

3. **Cache de respostas** (implementar)
   - Armazene respostas comuns
   - Reduza chamadas repetidas

4. **Batch processing** (implementar)
   - Processe múltiplos itens de uma vez
   - Use workflows para paralelizar

---

## 🧪 Testes

### Estrutura

```
tests/
├── unit/               # Testes de unidade (core/)
├── integration/        # Testes de integração (providers)
└── e2e/               # Testes end-to-end (workflows)
```

### Rodar Testes

```bash
npm test                # Todos os testes
npm run test:unit       # Só unit tests
npm run test:int        # Só integration tests
```

---

## 🔄 Ciclo de Desenvolvimento

```
1. Ideia → Definir requisitos

2. Escolher componente:
   - Projeto? → Aplicação independente
   - Agente? → Loop autônomo
   - Skill? → Bloco reutilizável
   - MCP? → Extensão do Claude Code

3. Scaffold → node tools/scaffold.js <tipo> <nome>

4. Implementar → Editar arquivos gerados

5. Testar → node <componente>/index.js

6. Documentar → Atualizar README.md

7. Commit → git add . && git commit && git push

8. Usar → Importar ou chamar via Claude Code
```

---

## 📚 Leitura Adicional

- [INSTALLATION.md](./INSTALLATION.md) — Setup completo
- [QUICK_START.md](./QUICK_START.md) — Primeiros passos
- [docs/guides/](./docs/guides/) — Guias detalhados
- [docs/api-reference/](./docs/api-reference/) — Referência técnica

---

**Arquitetura documentada! 🏗️**

Agora você entende como o workspace funciona por dentro e pode contribuir ou estender facilmente.
