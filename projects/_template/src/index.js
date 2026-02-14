/**
 * Projeto: {{NAME}}
 *
 * Ponto de entrada principal.
 * O core/llm está disponível via import relativo.
 */

import { createProvider } from '../../core/llm/index.js';
import { loadEnv, createLogger } from '../../core/utils/index.js';

loadEnv();
const log = createLogger('{{NAME}}');

async function main() {
  log.info('Projeto {{NAME}} iniciado');

  // Exemplo: usar qualquer LLM provider
  const llm = createProvider(); // usa DEFAULT_PROVIDER do .env
  const response = await llm.chat([
    { role: 'system', content: 'Responda de forma concisa em português.' },
    { role: 'user', content: 'Olá! Quem é você?' },
  ]);

  log.info('Resposta:', response.text);
}

main().catch(console.error);
