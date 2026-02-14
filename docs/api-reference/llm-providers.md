# API Reference: LLM Providers

## `createProvider(name?, config?)`

Cria uma instância de um provider de LLM.

**Import:**
```javascript
import { createProvider } from './core/llm/index.js';
```

**Parâmetros:**

| Parâmetro | Tipo     | Default                          | Descrição              |
|-----------|----------|----------------------------------|------------------------|
| `name`    | `string` | `process.env.DEFAULT_PROVIDER`   | Nome do provider       |
| `config`  | `Object` | `{}`                             | Config extra           |

**Providers disponíveis:** `'claude'`, `'openai'`, `'gemini'`, `'ollama'`

**Retorno:** Instância de `BaseLLMProvider`

**Exemplo:**
```javascript
const claude = createProvider('claude');
const gpt = createProvider('openai', { model: 'gpt-4o-mini' });
const llm = createProvider(); // usa DEFAULT_PROVIDER
```

---

## `BaseLLMProvider`

Classe base que todos os providers implementam.

### Propriedades

| Propriedade | Tipo     | Descrição                    |
|-------------|----------|------------------------------|
| `name`      | `string` | Nome do provider             |
| `model`     | `string` | Modelo padrão                |
| `maxTokens` | `number` | Máximo de tokens por resposta|
| `baseUrl`   | `string` | URL da API                   |
| `apiKey`    | `string` | Chave de API                 |

### `.chat(messages, options?)`

Envia mensagens e retorna resposta completa.

**Parâmetros:**

| Parâmetro    | Tipo    | Descrição                        |
|--------------|---------|----------------------------------|
| `messages`   | `Array` | Lista de `{role, content}`       |
| `options`    | `Object`| Configurações opcionais          |

**Roles válidos:** `'system'`, `'user'`, `'assistant'`

**Options:**

| Campo         | Tipo     | Descrição                        |
|---------------|----------|----------------------------------|
| `model`       | `string` | Override do modelo               |
| `maxTokens`   | `number` | Limite de tokens na resposta     |
| `temperature` | `number` | Criatividade (0.0 a 1.0)        |
| `tools`       | `Array`  | Ferramentas para function calling|

**Retorno:**

```typescript
{
  text: string;       // Resposta do modelo
  usage: {            // Uso de tokens
    input_tokens: number;
    output_tokens: number;
  };
  model: string;      // Modelo usado
  raw: Object;        // Resposta original da API
}
```

**Exemplo:**
```javascript
const res = await llm.chat(
  [
    { role: 'system', content: 'Seja conciso.' },
    { role: 'user', content: 'Explique REST APIs.' },
  ],
  { temperature: 0.3, maxTokens: 500 }
);
console.log(res.text);
```

### `.stream(messages, options?)`

Envia mensagens e retorna AsyncGenerator com chunks.

**Retorno:** `AsyncGenerator<{ text: string, done: boolean }>`

```javascript
for await (const chunk of llm.stream(messages)) {
  process.stdout.write(chunk.text);
}
```

### `.embed(text)`

Gera embedding vetorial de um texto.

**Retorno:** `Promise<number[]>`

```javascript
const vector = await llm.embed('Texto exemplo');
// [0.0123, -0.0456, ...]
```

Nota: suportado por OpenAI, Gemini e Ollama. Claude não suporta.

### `.testConnection()`

Testa se o provider está acessível.

**Retorno:**
```typescript
{
  ok: boolean;        // Se conectou com sucesso
  message: string;    // Resposta ou mensagem de erro
  latencyMs: number;  // Tempo de resposta em ms
}
```

---

## `testAllProviders()`

Testa conexão com todos os providers configurados.

**Import:**
```javascript
import { testAllProviders } from './core/llm/index.js';
```

**Retorno:** `Promise<Object>` — Resultado por provider

```javascript
const results = await testAllProviders();
// {
//   claude: { ok: true, message: "Olá!", latencyMs: 342 },
//   openai: { ok: true, message: "Hello!", latencyMs: 521 },
//   gemini: { ok: false, message: "API key missing", latencyMs: 2 },
//   ollama: { ok: false, message: "Connection refused", latencyMs: 1 },
// }
```

---

## Providers Específicos

### `ClaudeProvider`

```javascript
import { ClaudeProvider } from './core/llm/claude-provider.js';
const claude = new ClaudeProvider({
  model: 'claude-opus-4-20250514',
  apiKey: 'sk-ant-...',    // ou usa ANTHROPIC_API_KEY do .env
  apiVersion: '2023-06-01', // versão da API Anthropic
});
```

### `OpenAIProvider`

```javascript
import { OpenAIProvider } from './core/llm/openai-provider.js';
const gpt = new OpenAIProvider({
  model: 'gpt-4o-mini',
  apiKey: 'sk-...',    // ou usa OPENAI_API_KEY do .env
});
```

### `GeminiProvider`

```javascript
import { GeminiProvider } from './core/llm/gemini-provider.js';
const gemini = new GeminiProvider({
  model: 'gemini-2.0-flash',
  apiKey: 'AIza...',   // ou usa GOOGLE_API_KEY do .env
});
```

### `OllamaProvider`

```javascript
import { OllamaProvider } from './core/llm/ollama-provider.js';
const ollama = new OllamaProvider({
  model: 'llama3.1',
  baseUrl: 'http://localhost:11434',  // ou usa OLLAMA_BASE_URL do .env
});
```
