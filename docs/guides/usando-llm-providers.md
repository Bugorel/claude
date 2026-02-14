# Guia: Usando os LLM Providers

## Visão Geral

O workspace oferece uma interface unificada para 4 providers de LLM.
Todos compartilham a mesma API — trocar de provider é mudar uma string.

```javascript
import { createProvider } from './core/llm/index.js';

const llm = createProvider('claude');   // Anthropic Claude
const llm = createProvider('openai');   // OpenAI GPT
const llm = createProvider('gemini');   // Google Gemini
const llm = createProvider('ollama');   // Ollama (local)
const llm = createProvider();           // Usa DEFAULT_PROVIDER do .env
```

## Configurando API Keys

Copie o `.env.example` e preencha suas chaves:

```bash
cp .env.example .env
```

```env
# .env
DEFAULT_PROVIDER=claude

ANTHROPIC_API_KEY=sk-ant-...
OPENAI_API_KEY=sk-...
GOOGLE_API_KEY=AIza...
OLLAMA_BASE_URL=http://localhost:11434
```

Apenas configure as chaves dos providers que for usar.

## API Unificada

### chat() — Resposta completa

```javascript
const response = await llm.chat(
  [
    { role: 'system', content: 'Responda de forma concisa.' },
    { role: 'user', content: 'O que é Node.js?' },
  ],
  {
    model: 'claude-sonnet-4-20250514',  // opcional, usa defaultModel
    maxTokens: 2048,                     // opcional
    temperature: 0.7,                    // opcional (0-1)
    tools: [],                           // opcional (function calling)
  }
);

console.log(response.text);    // "Node.js é um runtime..."
console.log(response.usage);   // { input_tokens: 23, output_tokens: 150 }
console.log(response.model);   // "claude-sonnet-4-20250514"
console.log(response.raw);     // Resposta original da API
```

### stream() — Resposta em streaming

```javascript
for await (const chunk of llm.stream(messages, options)) {
  process.stdout.write(chunk.text);
  if (chunk.done) break;
}
```

### embed() — Embeddings

```javascript
const vector = await llm.embed('Texto para embedding');
// [0.0123, -0.0456, 0.0789, ...]
```

Nota: nem todos os providers suportam embeddings.

### testConnection() — Verificar se funciona

```javascript
const result = await llm.testConnection();
// { ok: true, message: "Olá!", latencyMs: 342 }
```

## Comparando Providers

| Feature      | Claude    | OpenAI   | Gemini   | Ollama    |
|-------------|-----------|----------|----------|-----------|
| Streaming   | ✅        | ✅       | ✅       | ✅        |
| Tools       | ✅        | ✅       | ✅       | ❌        |
| Vision      | ✅        | ✅       | ✅       | ❌        |
| Embeddings  | ❌        | ✅       | ✅       | ✅        |
| Local       | ❌        | ❌       | ❌       | ✅        |
| Custo       | API       | API      | API      | Gratuito  |

## Modelos Disponíveis

### Claude (Anthropic)
- `claude-sonnet-4-20250514` — Padrão, bom equilíbrio
- `claude-opus-4-20250514` — Mais inteligente, mais caro
- `claude-haiku-4-5-20251001` — Mais rápido e barato

### OpenAI
- `gpt-4o` — Padrão, multimodal
- `gpt-4o-mini` — Rápido e barato
- `o1-preview` — Raciocínio avançado

### Gemini
- `gemini-2.0-flash` — Rápido e capaz
- `gemini-2.0-flash-lite` — Ultra-rápido
- `gemini-1.5-pro` — Contexto gigante (1M tokens)

### Ollama (Local)
- `llama3.1` — Meta, uso geral
- `codellama` — Especializado em código
- `mistral` — Francês, eficiente
- `deepseek-coder-v2` — Código (ótimo)
- `qwen2.5-coder` — Código (chinês/inglês)

## Padrões Úteis

### Trocar provider por tarefa

```javascript
// Tarefas complexas com Claude
const analise = await createProvider('claude').chat(msgAnalise);

// Tarefas rápidas com Ollama (grátis)
const resumo = await createProvider('ollama').chat(msgResumo);
```

### Fallback entre providers

```javascript
async function chatWithFallback(messages, providers = ['claude', 'openai', 'ollama']) {
  for (const name of providers) {
    try {
      const llm = createProvider(name);
      return await llm.chat(messages);
    } catch (err) {
      console.warn(`${name} falhou: ${err.message}`);
    }
  }
  throw new Error('Todos os providers falharam');
}
```

### Medir custo e performance

```javascript
const start = Date.now();
const res = await llm.chat(messages);
const ms = Date.now() - start;

console.log(`Provider: ${res.model}`);
console.log(`Latência: ${ms}ms`);
console.log(`Tokens: ${JSON.stringify(res.usage)}`);
```

## Dicas

- Use `ollama` para desenvolvimento e testes (gratuito, local)
- Use `claude` ou `openai` para produção (mais consistentes)
- `gemini-1.5-pro` é ideal para contextos muito longos
- Sempre trate erros — APIs podem ficar indisponíveis
- Guarde o `response.raw` se precisar acessar dados específicos do provider
