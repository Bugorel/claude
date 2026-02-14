/**
 * LLM Provider Factory — Cria providers de forma unificada
 *
 * Uso:
 *   import { createProvider } from './core/llm/index.js';
 *   const llm = createProvider('claude');
 *   const res = await llm.chat([{ role: 'user', content: 'Olá!' }]);
 */

import { ClaudeProvider } from './claude-provider.js';
import { OpenAIProvider } from './openai-provider.js';
import { GeminiProvider } from './gemini-provider.js';
import { OllamaProvider } from './ollama-provider.js';

const PROVIDERS = {
  claude: ClaudeProvider,
  openai: OpenAIProvider,
  gemini: GeminiProvider,
  ollama: OllamaProvider,
};

/**
 * Cria uma instância do provider de LLM
 * @param {string} [providerName] - 'claude' | 'openai' | 'gemini' | 'ollama'
 * @param {Object} [config] - Configurações extras (model, apiKey, etc.)
 * @returns {BaseLLMProvider}
 */
export function createProvider(providerName, config = {}) {
  const name = providerName || process.env.DEFAULT_PROVIDER || 'claude';
  const Provider = PROVIDERS[name];

  if (!Provider) {
    const available = Object.keys(PROVIDERS).join(', ');
    throw new Error(`Provider "${name}" não encontrado. Disponíveis: ${available}`);
  }

  return new Provider(config);
}

/**
 * Testa conexão com todos os providers configurados
 * @returns {Promise<Object>} Resultado por provider
 */
export async function testAllProviders() {
  const results = {};
  for (const [name, Provider] of Object.entries(PROVIDERS)) {
    const provider = new Provider();
    results[name] = await provider.testConnection();
  }
  return results;
}

export { ClaudeProvider, OpenAIProvider, GeminiProvider, OllamaProvider };
