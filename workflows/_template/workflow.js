/**
 * Workflow: {{NAME}}
 *
 * Pipeline com steps encadeados.
 * Cada step recebe o output do anterior como input.
 */

import { createProvider } from '../../core/llm/index.js';
import { loadEnv, createLogger } from '../../core/utils/index.js';

loadEnv();
const log = createLogger('workflow:{{NAME}}');

// ── Defina seus Steps ──────────────────────────────────

const steps = [
  {
    name: 'collect',
    description: 'Coleta e prepara os dados de entrada',
    execute: async (input, context) => {
      log.info('📥 Coletando dados...');
      return { ...input, collected: true, timestamp: new Date().toISOString() };
    },
  },
  {
    name: 'process',
    description: 'Processa com LLM',
    execute: async (input, context) => {
      log.info('🤖 Processando com LLM...');
      const llm = createProvider(context.provider);
      const response = await llm.chat([
        { role: 'system', content: 'Processe os dados recebidos e retorne um resumo.' },
        { role: 'user', content: JSON.stringify(input) },
      ]);
      return { ...input, processed: true, llmOutput: response.text };
    },
  },
  {
    name: 'output',
    description: 'Formata e retorna o resultado final',
    execute: async (input, context) => {
      log.info('📤 Formatando output...');
      return { result: input.llmOutput, metadata: { steps: 3, timestamp: input.timestamp } };
    },
  },
];

// ── Runner ─────────────────────────────────────────────

export async function runWorkflow(initialInput, options = {}) {
  const context = { provider: options.provider };
  let data = initialInput;

  log.info(`🚀 Workflow {{NAME}} iniciado (${steps.length} steps)`);

  for (const [i, step] of steps.entries()) {
    log.info(`── Step ${i + 1}/${steps.length}: ${step.name} ──`);
    data = await step.execute(data, context);
  }

  log.info('✅ Workflow concluído');
  return data;
}

// Entry point
const input = { query: process.argv.slice(2).join(' ') || 'teste' };
runWorkflow(input).then(result => {
  console.log('\n📋 Resultado:', JSON.stringify(result, null, 2));
}).catch(console.error);
