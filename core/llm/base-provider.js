/**
 * Base LLM Provider — Interface unificada para todos os providers
 */
export class BaseLLMProvider {
  constructor(config = {}) {
    this.name = config.name || 'base';
    this.model = config.model || '';
    this.maxTokens = config.maxTokens || 4096;
    this.baseUrl = config.baseUrl || '';
    this.apiKey = config.apiKey || '';
  }

  /**
   * Envia mensagens e retorna resposta completa
   * @param {Array<{role: string, content: string}>} messages
   * @param {Object} options - { model, maxTokens, temperature, tools }
   * @returns {Promise<{text: string, usage: Object, model: string}>}
   */
  async chat(messages, options = {}) {
    throw new Error(`chat() não implementado em ${this.name}`);
  }

  /**
   * Envia mensagens e retorna stream
   * @param {Array<{role: string, content: string}>} messages
   * @param {Object} options
   * @yields {{text: string, done: boolean}}
   */
  async *stream(messages, options = {}) {
    throw new Error(`stream() não implementado em ${this.name}`);
  }

  /**
   * Gera embeddings (se suportado)
   * @param {string} text
   * @returns {Promise<number[]>}
   */
  async embed(text) {
    throw new Error(`embed() não suportado em ${this.name}`);
  }

  /**
   * Testa conexão com o provider
   * @returns {Promise<{ok: boolean, message: string, latencyMs: number}>}
   */
  async testConnection() {
    const start = Date.now();
    try {
      const res = await this.chat([{ role: 'user', content: 'ping' }], { maxTokens: 10 });
      return { ok: true, message: res.text.slice(0, 50), latencyMs: Date.now() - start };
    } catch (err) {
      return { ok: false, message: err.message, latencyMs: Date.now() - start };
    }
  }
}
