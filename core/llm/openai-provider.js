import { BaseLLMProvider } from './base-provider.js';

export class OpenAIProvider extends BaseLLMProvider {
  constructor(config = {}) {
    super({
      name: 'openai',
      model: config.model || process.env.OPENAI_MODEL || 'gpt-4o',
      maxTokens: config.maxTokens || 4096,
      baseUrl: config.baseUrl || 'https://api.openai.com/v1',
      apiKey: config.apiKey || process.env.OPENAI_API_KEY,
    });
  }

  async chat(messages, options = {}) {
    const model = options.model || this.model;
    const maxTokens = options.maxTokens || this.maxTokens;

    const body = {
      model,
      messages,
      max_completion_tokens: maxTokens,
      ...(options.temperature !== undefined && { temperature: options.temperature }),
      ...(options.tools && { tools: options.tools.map(t => ({ type: 'function', function: t })) }),
    };

    const res = await fetch(`${this.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const err = await res.text();
      throw new Error(`OpenAI API error ${res.status}: ${err}`);
    }

    const data = await res.json();

    return {
      text: data.choices?.[0]?.message?.content || '',
      usage: data.usage || {},
      model: data.model,
      raw: data,
    };
  }
}
