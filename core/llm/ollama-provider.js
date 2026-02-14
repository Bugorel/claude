import { BaseLLMProvider } from './base-provider.js';

export class OllamaProvider extends BaseLLMProvider {
  constructor(config = {}) {
    super({
      name: 'ollama',
      model: config.model || process.env.OLLAMA_MODEL || 'llama3.1',
      maxTokens: config.maxTokens || 4096,
      baseUrl: config.baseUrl || process.env.OLLAMA_BASE_URL || 'http://localhost:11434',
      apiKey: '', // Ollama não precisa de API key
    });
  }

  async chat(messages, options = {}) {
    const model = options.model || this.model;

    const body = {
      model,
      messages,
      stream: false,
      options: {
        num_predict: options.maxTokens || this.maxTokens,
        ...(options.temperature !== undefined && { temperature: options.temperature }),
      },
    };

    const res = await fetch(`${this.baseUrl}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const err = await res.text();
      throw new Error(`Ollama error ${res.status}: ${err}`);
    }

    const data = await res.json();

    return {
      text: data.message?.content || '',
      usage: {
        prompt_tokens: data.prompt_eval_count || 0,
        completion_tokens: data.eval_count || 0,
      },
      model: data.model,
      raw: data,
    };
  }

  async testConnection() {
    const start = Date.now();
    try {
      const res = await fetch(`${this.baseUrl}/api/tags`);
      if (!res.ok) throw new Error(`Status ${res.status}`);
      const data = await res.json();
      const models = data.models?.map(m => m.name) || [];
      return {
        ok: true,
        message: `Ollama rodando. Modelos: ${models.join(', ') || 'nenhum'}`,
        latencyMs: Date.now() - start,
      };
    } catch (err) {
      return { ok: false, message: `Ollama offline: ${err.message}`, latencyMs: Date.now() - start };
    }
  }
}
