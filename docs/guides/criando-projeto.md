# Guia: Criando um Projeto

## O que é um Projeto?

Um projeto é uma aplicação independente que usa a infraestrutura do workspace.
Ele tem seu próprio `package.json`, dependências e estrutura, mas compartilha
o core de LLM providers e utilitários.

## Passo a Passo

### 1. Crie a estrutura

```bash
node tools/scaffold.js project minha-app
cd projects/minha-app
npm install
```

Estrutura gerada:

```
projects/minha-app/
├── src/
│   └── index.js     → Entry point
├── tests/
│   └── index.test.js
├── package.json
└── README.md
```

### 2. Use os LLM Providers

O projeto herda acesso a todos os providers do workspace:

```javascript
// src/index.js
import { createProvider } from '../../core/llm/index.js';
import { loadEnv, createLogger } from '../../core/utils/index.js';

loadEnv();
const log = createLogger('minha-app');

async function main() {
  const llm = createProvider(); // usa DEFAULT_PROVIDER do .env

  const response = await llm.chat([
    { role: 'system', content: 'Você é um assistente para minha aplicação.' },
    { role: 'user', content: 'Olá!' },
  ]);

  log.info(response.text);
  log.info(`Tokens usados: ${JSON.stringify(response.usage)}`);
}

main().catch(console.error);
```

### 3. Importe skills existentes

```javascript
import { execute as resumir } from '../../skills/resumidor/handler.js';
import { execute as traduzir } from '../../skills/tradutor/handler.js';

const texto = 'Texto longo em inglês...';
const resumo = await resumir(texto);
const traduzido = await traduzir(resumo, { provider: 'gemini' });
```

### 4. Use múltiplos providers

```javascript
const claude = createProvider('claude');
const gpt = createProvider('openai');

// Compara respostas
const [resClaude, resGpt] = await Promise.all([
  claude.chat([{ role: 'user', content: 'Explique REST' }]),
  gpt.chat([{ role: 'user', content: 'Explique REST' }]),
]);

console.log('Claude:', resClaude.text.slice(0, 100));
console.log('GPT:', resGpt.text.slice(0, 100));
```

## Estrutura Sugerida para Projetos Maiores

```
projects/minha-app/
├── src/
│   ├── index.js          → Entry point
│   ├── routes/            → Rotas (se for API)
│   ├── services/          → Lógica de negócio
│   └── prompts/           → System prompts específicos
├── data/                  → Dados locais (gitignored)
├── tests/
├── .env                   → Config local do projeto
├── package.json
└── README.md
```

## Usando o Projeto como API

```javascript
import { createServer } from 'http';
import { createProvider } from '../../core/llm/index.js';
import { loadEnv } from '../../core/utils/index.js';

loadEnv();
const llm = createProvider();

const server = createServer(async (req, res) => {
  if (req.method === 'POST' && req.url === '/chat') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', async () => {
      const { message } = JSON.parse(body);
      const response = await llm.chat([{ role: 'user', content: message }]);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ reply: response.text }));
    });
  }
});

server.listen(3000, () => console.log('API rodando em http://localhost:3000'));
```

## Dicas

- Cada projeto é isolado — tem suas próprias dependências
- Use imports relativos para acessar o core (`../../core/...`)
- Mantenha prompts específicos do projeto em `src/prompts/`
- Crie um `.env` local se o projeto precisa de configs diferentes
- Adicione README.md documentando o que o projeto faz
