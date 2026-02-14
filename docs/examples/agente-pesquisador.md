# Exemplo: Agente Pesquisador

Um agente que recebe um tópico e gera um resumo pesquisando múltiplas fontes.

## Criando

```bash
node tools/scaffold.js agent pesquisador
```

## Código: `agents/pesquisador/agent.js`

```javascript
import { createProvider } from '../../core/llm/index.js';
import { loadEnv, createLogger } from '../../core/utils/index.js';

loadEnv();
const log = createLogger('agent:pesquisador');

const tools = {
  buscar: {
    description: 'Busca informações sobre um subtópico',
    parameters: { query: { type: 'string' } },
    execute: async ({ query }) => {
      log.info(`🔍 Buscando: ${query}`);
      // Aqui você conectaria a uma API real (Google, Wikipedia, etc.)
      // Exemplo simulado:
      const llm = createProvider('ollama'); // grátis para pesquisa
      const res = await llm.chat([
        { role: 'user', content: `Dê 3 fatos importantes sobre: ${query}` }
      ], { maxTokens: 300 });
      return res.text;
    },
  },

  rascunho: {
    description: 'Escreve um rascunho de seção do resumo',
    parameters: {
      titulo: { type: 'string' },
      conteudo: { type: 'string' },
    },
    execute: async ({ titulo, conteudo }) => {
      log.info(`📝 Rascunhando: ${titulo}`);
      return `## ${titulo}\n${conteudo}`;
    },
  },

  done: {
    description: 'Finaliza com o resumo completo',
    parameters: { summary: { type: 'string' } },
    execute: async ({ summary }) => summary,
  },
};

const SYSTEM = `Você é um pesquisador. Para o tópico dado:
1. Use "buscar" para pesquisar 2-3 subtópicos relevantes
2. Use "rascunho" para escrever cada seção
3. Use "done" com o resumo final compilado

Responda APENAS com JSON: {"tool":"nome","args":{...}}`;

async function pesquisar(topico) {
  const llm = createProvider('claude');
  const messages = [
    { role: 'system', content: SYSTEM },
    { role: 'user', content: `Pesquise sobre: ${topico}` },
  ];

  for (let step = 0; step < 15; step++) {
    const res = await llm.chat(messages);
    messages.push({ role: 'assistant', content: res.text });

    try {
      const action = JSON.parse(res.text);
      if (tools[action.tool]) {
        const result = await tools[action.tool].execute(action.args);
        if (action.tool === 'done') return result;
        messages.push({ role: 'user', content: `Resultado: ${result}` });
      }
    } catch {
      return res.text;
    }
  }
}

// Uso
const topico = process.argv.slice(2).join(' ') || 'MCP servers';
pesquisar(topico).then(r => console.log('\n📋 Resultado:\n', r));
```

## Executando

```bash
cd agents/pesquisador
node agent.js "inteligência artificial generativa"
```

## Saída esperada

```
ℹ️  [agent:pesquisador] 🔍 Buscando: história da IA generativa
ℹ️  [agent:pesquisador] 🔍 Buscando: modelos de linguagem atuais
ℹ️  [agent:pesquisador] 📝 Rascunhando: História
ℹ️  [agent:pesquisador] 📝 Rascunhando: Modelos Atuais
ℹ️  [agent:pesquisador] ✅ Concluído

📋 Resultado:
## História
A IA generativa começou com...
## Modelos Atuais
Os principais modelos são...
```
