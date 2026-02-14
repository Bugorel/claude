/**
 * Skill: {{NAME}}
 *
 * Handler que implementa a lógica da skill.
 * Pode ser importado por agentes, projetos ou MCP servers.
 */

import { createProvider } from '../../core/llm/index.js';
import { readFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const SKILL_PROMPT = readFileSync(resolve(__dirname, 'SKILL.md'), 'utf-8');

/**
 * Executa a skill
 * @param {string} input - Dados de entrada
 * @param {Object} options - { provider, model, ... }
 * @returns {Promise<string>} Resultado
 */
export async function execute(input, options = {}) {
  const llm = createProvider(options.provider);

  const response = await llm.chat([
    { role: 'system', content: SKILL_PROMPT },
    { role: 'user', content: input },
  ]);

  return response.text;
}
