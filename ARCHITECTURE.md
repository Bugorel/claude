# 📐 Arquitetura — Claude Workspace

## Visão Geral

```
┌─────────────────────────────────────────────────────────┐
│                    CLAUDE WORKSPACE                      │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌───────────┐  │
│  │ Projects │ │ Agents   │ │ Skills   │ │ Workflows │  │
│  └────┬─────┘ └────┬─────┘ └────┬─────┘ └─────┬─────┘  │
│       │             │            │              │        │
│       └─────────────┴────────────┴──────────────┘        │
│                         │                                │
│              ┌──────────▼──────────┐                     │
│              │     CORE LAYER      │                     │
│              │  ┌───────────────┐  │                     │
│              │  │ LLM Providers │  │                     │
│              │  │ (Unified API) │  │                     │
│              │  └───────┬───────┘  │                     │
│              │  ┌───────┴───────┐  │                     │
│              │  │  MCP Utils    │  │                     │
│              │  └───────────────┘  │                     │
│              └─────────────────────┘                     │
│                         │                                │
│       ┌─────────┬───────┴────┬──────────┐               │
│       ▼         ▼            ▼          ▼               │
│  ┌─────────┐┌────────┐┌──────────┐┌─────────┐          │
│  │ Claude  ││  GPT   ││  Gemini  ││ Ollama  │          │
│  │   API   ││  API   ││   API    ││ (local) │          │
│  └─────────┘└────────┘└──────────┘└─────────┘          │
│                                                         │
├─────────────────────────────────────────────────────────┤
│  config/     → Configuração centralizada                │
│  tools/      → CLI scaffolding & validação              │
│  .claude/    → Claude Code integration                  │
│  mcp-servers/→ Servidores MCP customizados              │
└─────────────────────────────────────────────────────────┘
```

## Camada Core — LLM Providers

Todos os providers implementam a mesma interface:

```typescript
interface LLMProvider {
  name: string;
  chat(messages: Message[], options?: ChatOptions): Promise<ChatResponse>;
  stream(messages: Message[], options?: ChatOptions): AsyncGenerator<StreamChunk>;
  embed?(text: string): Promise<number[]>;
}
```

Isso permite trocar de provider com uma linha de código.

## Camada MCP

MCP Servers seguem o protocolo Model Context Protocol:

```
Client (Claude Code / VS Code)
    │
    ▼  stdio / SSE
┌─────────────────┐
│   MCP Server    │
│  ┌───────────┐  │
│  │  Tools    │  │  ← Ferramentas que o LLM pode chamar
│  ├───────────┤  │
│  │ Resources │  │  ← Dados que o LLM pode ler
│  ├───────────┤  │
│  │  Prompts  │  │  ← Templates de prompts
│  └───────────┘  │
└─────────────────┘
```

## Fluxo de um Agente

```
┌──────────┐     ┌──────────┐     ┌──────────┐
│ OBSERVE  │────▶│  THINK   │────▶│   ACT    │
│ (input)  │     │  (LLM)   │     │ (tools)  │
└──────────┘     └──────────┘     └────┬─────┘
     ▲                                  │
     └──────────────────────────────────┘
                 (loop até concluir)
```

## Fluxo de um Workflow

```
Step 1 (input) → Step 2 (process) → Step 3 (LLM) → Step 4 (output)
     │                  │                 │               │
     └── context ───────┴── context ──────┴── context ────┘
```

## Convenções

| Item         | Convenção                                    |
|-------------|----------------------------------------------|
| Linguagem   | JavaScript/TypeScript (Node.js ≥ 18)         |
| Módulos     | ES Modules (`import/export`)                 |
| Nomes       | kebab-case para pastas, camelCase para código|
| Config      | JSON em `config/`, `.env` para secrets       |
| Templates   | Sempre em `_template/` dentro de cada seção  |
| Testes      | Colocados junto ao código ou em `tests/`     |
| MCP         | Um server por pasta em `mcp-servers/`        |
