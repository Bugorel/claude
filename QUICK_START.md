# ⚡ Guia Rápido — Claude Workspace

## 1. Instalação (2 min)

```bash
git clone https://github.com/SEU_USER/claude-workspace.git "D:\Documentos\Claude"
cd "D:\Documentos\Claude"
.\install.ps1          # Windows
cp .env.example .env   # Configure suas API keys
```

## 2. Primeiro Projeto (1 min)

```bash
node tools/scaffold.js project meu-app
cd projects/meu-app
npm install
```

Seu projeto já vem com:
- Acesso unificado a Claude, GPT, Gemini e Ollama
- Estrutura de pastas pronta
- Arquivo de configuração local

## 3. Usando LLMs no Código

```javascript
import { createProvider } from '../../core/llm/index.js';

// Usa o provider padrão (.env DEFAULT_PROVIDER)
const llm = createProvider();

// Ou escolhe um específico
const claude = createProvider('claude');
const gpt = createProvider('openai');
const gemini = createProvider('gemini');
const ollama = createProvider('ollama');

// API unificada
const response = await llm.chat([
  { role: 'system', content: 'Você é um assistente útil.' },
  { role: 'user', content: 'Olá!' }
]);
console.log(response.text);
```

## 4. Criando um Agente

```bash
node tools/scaffold.js agent meu-agente
```

Edite `agents/meu-agente/agent.js` — o template já vem com:
- Loop de decisão (observe → think → act)
- Sistema de ferramentas plugável
- Suporte a qualquer LLM provider

## 5. Criando um MCP Server

```bash
node tools/scaffold.js mcp-server meu-server
cd mcp-servers/meu-server
npm install
npm run dev   # Testa localmente
```

## 6. Criando uma Skill

```bash
node tools/scaffold.js skill minha-skill
```

Edite `skills/minha-skill/SKILL.md` com as instruções da skill.

## 7. Testando Conexões

```bash
node tools/test-llm.js                   # Todos os providers
node tools/test-llm.js --provider claude  # Só Claude
node tools/test-llm.js --provider ollama  # Só Ollama (precisa estar rodando)
```

## 8. Workflow Rápido

```bash
node tools/scaffold.js workflow meu-pipeline
```

Workflows encadeiam steps com input/output entre eles.

---

> 📖 Documentação completa: [README.md](./README.md)
> 📐 Detalhes da arquitetura: [ARCHITECTURE.md](./ARCHITECTURE.md)
