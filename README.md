# 🧠 Claude Workspace

**Ambiente completo para desenvolvimento com IA: projetos, agentes, skills, MCP servers e workflows.**

Compatível com **Claude (Anthropic)**, **GPT (OpenAI)**, **Gemini (Google)** e **Ollama (local)**.

---

## 📁 Estrutura

```
Claude/
├── config/          → Configurações globais (LLMs, MCP, settings)
├── core/            → Bibliotecas compartilhadas e abstração de LLMs
│   ├── llm/         → Providers unificados (Claude, GPT, Gemini, Ollama)
│   ├── mcp/         → Utilitários MCP (templates, client helpers)
│   └── utils/       → Funções auxiliares compartilhadas
├── projects/        → Seus projetos (cada um isolado com seu próprio setup)
├── agents/          → Agentes autônomos de IA
├── skills/          → Skills reutilizáveis para Claude/agentes
├── mcp-servers/     → Servidores MCP customizados
├── workflows/       → Pipelines de automação multi-step
├── tools/           → Scripts CLI (scaffold, test, validate)
├── docs/            → Documentação expandida e guias
├── tests/           → Testes globais
└── .claude/         → Configurações específicas do Claude Code
```

## 🎯 Como Usar — Claude Code (Recomendado)

A forma principal de interagir com este workspace é via **Claude Code** no terminal.
Abra o workspace e converse:

```bash
cd "E:\Claude"
claude
```

### Slash Commands

| Comando | O que faz |
|---------|-----------|
| `/help` | Lista todos os comandos disponíveis |
| `/run-llm` | **🔥 Executar prompts em qualquer LLM (economize tokens com Ollama!)** |
| `/scaffold` | Wizard interativo para criar qualquer componente |
| `/novo-projeto` | Criar projeto com código inicial |
| `/novo-agente` | Criar agente de IA com tools customizadas |
| `/nova-skill` | Criar skill reutilizável |
| `/novo-mcp` | Criar MCP server completo |
| `/novo-workflow` | Criar pipeline de automação |
| `/status` | Dashboard do workspace (componentes, providers, configs) |
| `/listar` | Listar todos os componentes criados |
| `/config` | Ver e editar configurações |
| `/deploy-mcp` | Registrar MCP server no Claude Desktop |
| `/test-connections` | Testar conexão com LLM providers |
| `/docs` | Ver documentação disponível |

#### Destaque: /run-llm

Execute qualquer prompt em qualquer LLM para economizar tokens:

```bash
# Usa Ollama (local/gratuito) por padrão
/run-llm "Explique recursão em JavaScript"

# Escolha o provider
/run-llm "Refatore este código" --provider openai
/run-llm "Analise este bug" --provider claude --verbose

# Estratégia: Use Ollama para tarefas simples, Claude/GPT para complexas
```

### Linguagem Natural

Você também pode pedir qualquer coisa em linguagem natural:

```
> cria um agente que lê arquivos CSV e gera relatórios
> faz um MCP server que acessa a API do GitHub
> cria um workflow que resume artigos de um RSS
> adiciona uma tool de busca no agente pesquisador
> mostra o status do workspace
```

O Claude Code entende o contexto do workspace e cria os arquivos corretamente.

## 🚀 Instalação Rápida

```bash
# 1. Clone o repositório
git clone https://github.com/vnfiora/claude.git
cd claude

# 2. Instale dependências
npm install

# 3. Configure suas API keys
cp .env.example .env  # Depois edite o .env com suas chaves

# 4. Teste as conexões
node tools/test-llm.js

# 5. Crie seu primeiro projeto
node tools/scaffold.js project meu-projeto
```

> 📦 **Instalação completa do zero**: [INSTALLATION.md](./INSTALLATION.md) — Inclui Node.js, Git, Ollama
> ⚡ **Quick Start**: [QUICK_START.md](./QUICK_START.md) — Primeiros passos após instalação
> 📐 **Arquitetura**: [ARCHITECTURE.md](./ARCHITECTURE.md) — Como o workspace funciona

## 🔌 Providers de LLM

| Provider  | Status | Modelo Padrão          | Tipo   | Custo |
|-----------|--------|------------------------|--------|-------|
| Claude    | ✅     | claude-sonnet-4-20250514 | API    | Pago  |
| GPT       | ✅     | gpt-4o                 | API    | Pago  |
| Gemini    | ✅     | gemini-2.0-flash       | API    | Pago  |
| Ollama    | ✅     | llama3.1               | Local  | **Grátis** |

**💡 Dica**: Use Ollama (local) para tarefas simples e economize tokens das APIs pagas!

## 🛠️ Comandos Úteis

```bash
# Scaffold (criar novos componentes a partir de templates)
node tools/scaffold.js project <nome>       # Novo projeto
node tools/scaffold.js agent <nome>         # Novo agente
node tools/scaffold.js skill <nome>         # Nova skill
node tools/scaffold.js mcp-server <nome>    # Novo MCP server
node tools/scaffold.js workflow <nome>      # Novo workflow

# Testar conexões LLM
node tools/test-llm.js                      # Testa todos
node tools/test-llm.js --provider claude    # Testa um específico

# Validar MCP server
node tools/validate-mcp.js mcp-servers/meu-server

# Rodar testes
npm test
```

## 🎯 Skills Incluídas

O workspace já vem com skills prontas para uso:

### `/run-llm` — Execute prompts em qualquer LLM

Economize tokens usando modelos locais (Ollama) para tarefas simples:

```bash
# Via Claude Code
/run-llm "Explique o conceito X" --provider ollama

# Via CLI diretamente
cd skills/run-llm
node handler.js "Sua pergunta" --provider ollama --verbose
```

**Características:**
- ✅ Suporta todos os providers (Claude, GPT, Gemini, Ollama)
- ✅ Ollama como padrão (gratuito/local)
- ✅ Modo verbose com métricas (tempo, tokens, custo)
- ✅ Perfeito para prototipar ou processar lotes sem custo

**Casos de uso:**
- Gerar documentação técnica (use Ollama)
- Análise de código simples (use Ollama)
- Tarefas complexas de raciocínio (use Claude/GPT)
- Comparar respostas de diferentes LLMs

## 📦 Templates

Cada diretório principal tem um `_template/` com a estrutura base:

- **projects/_template/** → Projeto Node.js com suporte a múltiplos LLMs
- **agents/_template/** → Agente com loop de decisão e ferramentas
- **skills/_template/** → Skill com SKILL.md e handler
- **mcp-servers/_template/** → MCP server completo com stdio transport
- **workflows/_template/** → Pipeline com steps encadeados

## 🔧 Claude Code Integration

O diretório `.claude/` contém configurações para o Claude Code:

```bash
.claude/
├── commands/        → Slash commands customizados (/scaffold, /test, etc.)
└── settings.json    → Configurações do Claude Code para este workspace
```

## 📚 Documentação

### Guias
- [Usando com Claude Code](./docs/guides/usando-claude-code.md) — **Comece aqui!** Interface principal
- [Configuração do Workspace](./docs/guides/configuracao.md) — Setup inicial, .env, configs
- [Usando LLM Providers](./docs/guides/usando-llm-providers.md) — API unificada, modelos, comparação
- [Criando um Projeto](./docs/guides/criando-projeto.md) — Aplicações independentes
- [Criando um Agente](./docs/guides/criando-agente.md) — Loop observe-think-act
- [Criando uma Skill](./docs/guides/criando-skill.md) — Blocos reutilizáveis de prompt + código
- [Criando um MCP Server](./docs/guides/criando-mcp-server.md) — Servidores para Claude Code/Desktop
- [Criando um Workflow](./docs/guides/criando-workflow.md) — Pipelines de automação

### API Reference
- [LLM Providers](./docs/api-reference/llm-providers.md) — createProvider, chat, stream, embed
- [Utilitários e CLI](./docs/api-reference/utils-e-cli.md) — loadEnv, createLogger, scaffold

### Exemplos Práticos
- [Agente Pesquisador](./docs/examples/agente-pesquisador.md) — Agente que pesquisa e gera resumos
- [MCP Server de Notas](./docs/examples/mcp-server-notas.md) — CRUD de notas via MCP
- [Workflow Resumo Comparativo](./docs/examples/workflow-resumo-comparativo.md) — Pipeline multi-LLM

## 📄 Licença

MIT - Use, modifique e distribua livremente.
