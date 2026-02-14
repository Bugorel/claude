import { BaseLLMProvider } from './base-provider.js';

export class GeminiProvider extends BaseLLMProvider {
  constructor(config = {}) {
    super({
      name: 'gemini',
      model: config.model || process.env.GEMINI_MODEL || 'gemini-2.0-flash',
      maxTokens: config.maxTokens || 8192,
      baseUrl: config.baseUrl || 'https://generativelanguage.googleapis.com/v1beta',
      apiKey: config.apiKey || process.env.GOOGLE_API_KEY,
    });
  }

  async chat(messages, options = {}) {
    const model = options.model || this.model;

    // Converte formato OpenAI → formato Gemini
    const systemInstruction = messages.find(m => m.role === 'system');
    const contents = messages
      .filter(m => m.role !== 'system')
      .map(m => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }],
      }));

    const body = {
      contents,
      ...(systemInstruction && {
        systemInstruction: { parts: [{ text: systemInstruction.content }] },
      }),
      generationConfig: {
        maxOutputTokens: options.maxTokens || this.maxTokens,
        ...(options.temperature !== undefined && { temperature: options.temperature }),
      },
    };

    const url = `${this.baseUrl}/models/${model}:generateContent?key=${this.apiKey}`;
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const err = await res.text();
      throw new Error(`Gemini API error ${res.status}: ${err}`);
    }

    const data = await res.json();
    const text = data.candidates?.[0]?.content?.parts?.map(p => p.text).join('') || '';

    return {
      text,
      usage: data.usageMetadata || {},
      model,
      raw: data,
    };
  }
}
