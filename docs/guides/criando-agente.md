# Guia: Criando um Agente

## O que é um Agente?

Um agente é um programa autônomo que usa um LLM para tomar decisões em loop.
Ele segue o ciclo **Observe → Think → Act** até concluir a tarefa.

```
┌──────────┐     ┌──────────┐     ┌──────────┐
│ OBSERVE  │────▶│  THINK   │────▶│   ACT    │
│ (input)  │     │  (LLM)   │     │ (tools)  │
└──────────┘     └──────────┘     └────┬─────┘
     ▲                                  │
     └──────────────────────────────────┘
```

## Passo a Passo

### 1. Crie a estrutura

```bash
node tools/scaffold.js agent meu-agente
cd agents/meu-agente
npm install
```

Isso gera:

```
agents/meu-agente/
├── agent.js       → Lógica principal do agente
├── package.json   → Dependências
└── README.md      → Documentação
```

### 2. Defina as ferramentas

Em `agent.js`, o objeto `tools` contém as ações que o agente pode executar.
Cada ferramenta tem `description`, `parameters` e `execute`:

```javascript
const tools = {
  buscar_web: {
    description: 'Busca informações na web',
    parameters: {
      query: { type: 'string', description: 'Termo de busca' }
    },
    execute: async ({ query }) => {
      // Sua lógica aqui (fetch, API, scraping, etc.)
      const resultado = await fetch(`https://api.exemplo.com/search?q=${query}`);
      return await resultado.text();
    },
  },

  salvar_arquivo: {
    description: 'Salva conteúdo em um arquivo',
    parameters: {
      path: { type: 'string', description: 'Caminho do arquivo' },
      content: { type: 'string', description: 'Conteúdo a salvar' },
    },
    execute: async ({ path, content }) => {
      writeFileSync(path, content);
      return `Arquivo salvo em ${path}`;
    },
  },

  done: {
    description: 'Sinaliza que a tarefa foi concluída',
    parameters: { summary: { type: 'string' } },
    execute: async ({ summary }) => summary,
  },
};
```

### 3. Configure o system prompt

O prompt do sistema define a personalidade e regras do agente:

```javascript
const SYSTEM_PROMPT = `Você é um agente de pesquisa.
Ferramentas disponíveis: ${Object.entries(tools)
  .map(([name, t]) => `${name}: ${t.description}`)
  .join('; ')}.

Responda APENAS com JSON: {"tool": "nome", "args": {"param": "valor"}}
Quando terminar, use a ferramenta "done".`;
```

### 4. Execute

```bash
# Com input via CLI
node agent.js "Pesquise sobre MCP servers e salve um resumo"

# Ou importando como módulo
import { runAgent } from './agent.js';
const resultado = await runAgent('Minha tarefa', { provider: 'claude' });
```

## Escolhendo o LLM Provider

O agente aceita qualquer provider configurado:

```javascript
// Usa o provider padrão (.env DEFAULT_PROVIDER)
await runAgent('tarefa');

// Ou especifica um
await runAgent('tarefa', { provider: 'openai' });
await runAgent('tarefa', { provider: 'gemini' });
await runAgent('tarefa', { provider: 'ollama' });
```

## Limitando Steps

Para evitar loops infinitos, defina `maxSteps`:

```javascript
await runAgent('tarefa complexa', { maxSteps: 20 });
```

O padrão é 10 steps. Se o agente atingir o limite, retorna o último output.

## Adicionando Ferramentas Externas

Ferramentas podem chamar APIs, ler arquivos, executar comandos, etc.
Basta adicionar ao objeto `tools`:

```javascript
tools.chamar_api = {
  description: 'Chama uma API REST',
  parameters: {
    url: { type: 'string', description: 'URL da API' },
    method: { type: 'string', description: 'GET ou POST' },
  },
  execute: async ({ url, method }) => {
    const res = await fetch(url, { method });
    return await res.text();
  },
};
```

## Dicas

- Mantenha as ferramentas simples e com descrições claras
- Use `done` como ferramenta de conclusão para sair do loop
- Teste com `ollama` localmente antes de gastar tokens com APIs
- Ative `LOG_LEVEL=debug` no `.env` para ver todo o raciocínio
- Cada step faz uma chamada à API — cuidado com custos em tarefas longas
