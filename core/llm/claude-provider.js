import { BaseLLMProvider } from './base-provider.js';

export class ClaudeProvider extends BaseLLMProvider {
  constructor(config = {}) {
    super({
      name: 'claude',
      model: config.model || process.env.CLAUDE_MODEL || 'claude-sonnet-4-20250514',
      maxTokens: config.maxTokens || 8192,
      baseUrl: config.baseUrl || 'https://api.anthropic.com',
      apiKey: config.apiKey || process.env.ANTHROPIC_API_KEY,
    });
    this.apiVersion = config.apiVersion || '2023-06-01';
  }

  async chat(messages, options = {}) {
    const model = options.model || this.model;
    const maxTokens = options.maxTokens || this.maxTokens;

    const systemMsg = messages.find(m => m.role === 'system');
    const userMessages = messages.filter(m => m.role !== 'system');

    const body = {
      model,
      max_tokens: maxTokens,
      messages: userMessages,
      ...(systemMsg && { system: systemMsg.content }),
      ...(options.temperature !== undefined && { temperature: options.temperature }),
      ...(options.tools && { tools: options.tools }),
    };

    const res = await fetch(`${this.baseUrl}/v1/messages`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': this.apiKey,
        'anthropic-version': this.apiVersion,
      },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const err = await res.text();
      throw new Error(`Claude API error ${res.status}: ${err}`);
    }

    const data = await res.json();
    const text = data.content.map(b => b.text || '').join('');

    return {
      text,
      usage: data.usage || {},
      model: data.model,
      raw: data,
    };
  }
}
