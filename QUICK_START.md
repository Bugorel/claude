# ⚡ Guia Rápido — Claude Workspace

> Comece a criar projetos com IA em minutos!

**Pré-requisito**: Se você ainda não instalou Node.js, Git e Ollama, siga primeiro o [INSTALLATION.md](./INSTALLATION.md)

---

## 1. Instalação e Configuração (3 min)

```bash
# Clone o repositório
git clone https://github.com/vnfiora/claude.git
cd claude

# Instale dependências
npm install

# Configure API keys
cp .env.example .env
```

**Edite o `.env`** e adicione suas chaves:
```env
# Pelo menos uma é necessária
ANTHROPIC_API_KEY=sk-ant-...    # Claude
OPENAI_API_KEY=sk-...           # GPT
GOOGLE_API_KEY=...              # Gemini

# Ollama (local - não precisa de key)
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=llama3.1

# Provider padrão (recomendado: ollama para economizar)
DEFAULT_PROVIDER=ollama
```

**Teste as conexões:**
```bash
node tools/test-llm.js
```

---

## 2. Primeira Skill: /run-llm (1 min)

Execute prompts em qualquer LLM sem escrever código:

```bash
# Via Claude Code (se estiver usando)
claude
> /run-llm "Explique o que é recursão"

# Ou via CLI diretamente
cd skills/run-llm
node handler.js "O que é machine learning?" --provider ollama --verbose
```

**Por que usar?**
- ✅ Economiza tokens (use Ollama para tarefas simples)
- ✅ Rápido para prototipar
- ✅ Compare respostas de diferentes LLMs

**Exemplos práticos:**
```bash
# Gere documentação (local/gratuito)
/run-llm "Documente esta função: function sum(a,b){return a+b}" --provider ollama

# Refatore código (use Claude para qualidade)
/run-llm "Refatore para Clean Code: [código]" --provider claude

# Analise bugs
/run-llm "Por que este código falha? [código]" --provider openai --verbose
```

---

## 3. Primeiro Projeto (2 min)

Crie um projeto completo com suporte a todos os LLMs:

```bash
# Crie o projeto
node tools/scaffold.js project meu-app
cd projects/meu-app
npm install
```

**O que foi criado:**
- ✅ Estrutura de pastas pronta
- ✅ Acesso unificado a Claude, GPT, Gemini, Ollama
- ✅ `index.js` com exemplo funcional
- ✅ `package.json` configurado

**Teste o projeto:**
```bash
node index.js
```

---

## 4. Usando LLMs no Código (3 min)

API unificada para todos os providers:

```javascript
import { createProvider } from '../../core/llm/index.js';
import { loadEnv } from '../../core/utils/index.js';

loadEnv();

// Provider padrão do .env
const llm = createProvider();

// Ou específico
const claude = createProvider('claude');
const gpt = createProvider('openai');
const ollama = createProvider('ollama');

// API unificada para todos
const response = await llm.chat([
  { role: 'system', content: 'Você é um assistente técnico.' },
  { role: 'user', content: 'Explique async/await em JavaScript' }
]);

console.log(response.text);
console.log('Tokens usados:', response.usage?.total_tokens);
```

**Estratégia de economia:**
```javascript
// Tarefa simples? Use Ollama (gratuito)
const ollama = createProvider('ollama');
const resumo = await ollama.chat([...]);

// Tarefa complexa? Use Claude/GPT (pago mas melhor)
const claude = createProvider('claude');
const analise = await claude.chat([...]);
```

---

## 5. Criando um Agente (5 min)

Agentes autônomos com loop de decisão:

```bash
node tools/scaffold.js agent assistente-dev
cd agents/assistente-dev
npm install
```

**Edite `agent.js`** e customize:
- Ferramentas disponíveis
- Lógica de decisão
- Provider de LLM

**Execute:**
```bash
node agent.js
```

---

## 6. Criando uma Skill (3 min)

Skills são blocos reutilizáveis de prompt + lógica:

```bash
node tools/scaffold.js skill resumir-codigo
```

**Edite `skills/resumir-codigo/SKILL.md`:**
```markdown
# Skill: resumir-codigo

Analise código e gere um resumo técnico conciso.

## Instruções
1. Identifique a linguagem
2. Liste as funções principais
3. Explique o fluxo de dados
4. Aponte complexidades
```

**Use programaticamente:**
```javascript
import { execute } from './skills/resumir-codigo/handler.js';

const resultado = await execute(codigoFonte, {
  provider: 'ollama',  // Economize usando local
  verbose: true
});
```

---

## 7. Criando um MCP Server (10 min)

MCP Servers estendem o Claude Code/Desktop:

```bash
node tools/scaffold.js mcp-server calculadora
cd mcp-servers/calculadora
npm install
```

**Implemente suas tools em `server.js`:**
```javascript
server.tool('somar', 'Soma dois números', {
  a: { type: 'number' },
  b: { type: 'number' }
}, async ({ a, b }) => {
  return { result: a + b };
});
```

**Registre no Claude Desktop:**
```bash
cd ../..
/deploy-mcp calculadora
```

---

## 8. Testando Tudo (2 min)

```bash
# Teste conexões LLM
node tools/test-llm.js

# Teste um provider específico
node tools/test-llm.js --provider ollama

# Valide um MCP server
node tools/validate-mcp.js mcp-servers/meu-server

# Liste componentes criados
/listar  # ou: ls projects/ agents/ skills/ mcp-servers/
```

---

## 9. Workflows (Bonus)

Encadeie múltiplos LLMs em pipelines:

```bash
node tools/scaffold.js workflow analise-comparativa
```

**Use case**: Compare respostas de Claude vs GPT vs Ollama para a mesma pergunta.

---

## Próximos Passos

✅ **Já instalou tudo?** Explore os exemplos em `docs/examples/`

📚 **Quer detalhes técnicos?** Leia:
- [ARCHITECTURE.md](./ARCHITECTURE.md) — Como funciona por dentro
- [docs/api-reference/](./docs/api-reference/) — Referência completa da API
- [docs/guides/](./docs/guides/) — Guias detalhados por componente

💡 **Dicas:**
- Use Ollama (local) sempre que possível para economizar
- Reserve Claude/GPT para tarefas que exigem raciocínio avançado
- Experimente a skill `/run-llm` antes de escrever código
- Skills e agentes podem ser usados programaticamente ou via Claude Code

---

## Comandos Úteis

```bash
# Criar componentes
node tools/scaffold.js <tipo> <nome>

# Testar LLMs
node tools/test-llm.js [--provider <nome>]

# Skill /run-llm
/run-llm "prompt" --provider ollama --verbose

# Claude Code
claude        # Abre interface interativa
/help         # Lista todos os slash commands
/status       # Dashboard do workspace

# Git
git add .
git commit -m "feat: adiciona novo componente"
git push
```

---

**Pronto! 🚀** Você agora sabe criar projetos, agentes, skills e MCP servers com IA.

> 🐛 Problemas? Consulte [INSTALLATION.md](./INSTALLATION.md#solução-de-problemas-comuns)
> 💬 Dúvidas? Abra uma issue: https://github.com/vnfiora/claude/issues
