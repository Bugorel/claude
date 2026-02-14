/**
 * Agente: {{NAME}}
 *
 * Loop de decisão: OBSERVE → THINK → ACT → (repeat)
 * Suporta ferramentas customizáveis e qualquer LLM provider.
 */

import { createProvider } from '../_template/../../core/llm/index.js';
import { loadEnv, createLogger } from '../../core/utils/index.js';

loadEnv();
const log = createLogger('agent:{{NAME}}');

// ── Ferramentas do Agente ──────────────────────────────
const tools = {
  search: {
    description: 'Busca informações sobre um tópico',
    parameters: { query: { type: 'string', description: 'Termo de busca' } },
    execute: async ({ query }) => {
      log.info(`🔍 Buscando: ${query}`);
      return `Resultados simulados para: ${query}`;
    },
  },
  calculate: {
    description: 'Faz cálculos matemáticos',
    parameters: { expression: { type: 'string', description: 'Expressão matemática' } },
    execute: async ({ expression }) => {
      try {
        const result = Function(`"use strict"; return (${expression})`)();
        return `${expression} = ${result}`;
      } catch {
        return `Erro ao calcular: ${expression}`;
      }
    },
  },
  done: {
    description: 'Sinaliza que a tarefa foi concluída',
    parameters: { summary: { type: 'string', description: 'Resumo do resultado' } },
    execute: async ({ summary }) => summary,
  },
};

// ── Loop Principal ─────────────────────────────────────

const SYSTEM_PROMPT = `Você é o agente {{NAME}}.
Você tem acesso a estas ferramentas: ${Object.entries(tools).map(([name, t]) => `${name}: ${t.description}`).join('; ')}.

Para usar uma ferramenta, responda EXATAMENTE neste formato JSON:
{"tool": "nome_da_ferramenta", "args": {"param": "valor"}}

Quando terminar, use a ferramenta "done".`;

async function runAgent(task, options = {}) {
  const llm = createProvider(options.provider);
  const maxSteps = options.maxSteps || 10;

  const messages = [
    { role: 'system', content: SYSTEM_PROMPT },
    { role: 'user', content: task },
  ];

  log.info(`🚀 Iniciando tarefa: ${task}`);

  for (let step = 1; step <= maxSteps; step++) {
    log.info(`── Step ${step}/${maxSteps} ──`);

    // THINK
    const response = await llm.chat(messages);
    const text = response.text.trim();
    log.info(`💭 LLM: ${text.slice(0, 200)}`);
    messages.push({ role: 'assistant', content: text });

    // ACT
    try {
      const action = JSON.parse(text);
      if (action.tool && tools[action.tool]) {
        const result = await tools[action.tool].execute(action.args || {});
        log.info(`🔧 ${action.tool}: ${String(result).slice(0, 200)}`);

        if (action.tool === 'done') {
          log.info(`✅ Concluído: ${result}`);
          return result;
        }

        messages.push({ role: 'user', content: `Resultado de ${action.tool}: ${result}` });
      } else {
        messages.push({ role: 'user', content: 'Responda com JSON válido usando uma ferramenta disponível.' });
      }
    } catch {
      // Resposta não é JSON — tratar como resposta final
      log.info('💬 Resposta direta (sem tool call)');
      return text;
    }
  }

  log.warn('⚠️ Limite de steps atingido');
  return messages[messages.length - 1].content;
}

// ── Entry Point ────────────────────────────────────────

const task = process.argv.slice(2).join(' ') || 'Olá! Descreva suas capacidades.';
runAgent(task).then(result => {
  console.log('\n📋 Resultado final:', result);
}).catch(console.error);

export { runAgent, tools };
