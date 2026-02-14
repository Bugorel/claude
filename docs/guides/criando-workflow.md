# Guia: Criando um Workflow

## O que é um Workflow?

Um workflow é um pipeline de steps encadeados. Cada step recebe o output
do anterior como input, formando uma cadeia de processamento:

```
Step 1 (input) → Step 2 (process) → Step 3 (LLM) → Step 4 (output)
     │                  │                 │               │
     └── context ───────┴── context ──────┴── context ────┘
```

Diferente de um agente (que decide o que fazer), um workflow segue uma
sequência fixa e previsível.

## Passo a Passo

### 1. Crie a estrutura

```bash
node tools/scaffold.js workflow pipeline-relatorio
cd workflows/pipeline-relatorio
```

### 2. Defina os steps

Em `workflow.js`, cada step é um objeto com `name`, `description` e `execute`:

```javascript
import { createProvider } from '../../core/llm/index.js';
import { loadEnv, createLogger } from '../../core/utils/index.js';
import { readFileSync, writeFileSync } from 'fs';

loadEnv();
const log = createLogger('workflow:pipeline-relatorio');

const steps = [
  {
    name: 'ler-dados',
    description: 'Lê o arquivo de dados brutos',
    execute: async (input, context) => {
      log.info('📥 Lendo dados...');
      const raw = readFileSync(input.filePath, 'utf-8');
      return { ...input, rawData: raw };
    },
  },

  {
    name: 'analisar',
    description: 'Analisa os dados com LLM',
    execute: async (input, context) => {
      log.info('🤖 Analisando com LLM...');
      const llm = createProvider(context.provider);
      const response = await llm.chat([
        { role: 'system', content: 'Analise os dados e extraia insights.' },
        { role: 'user', content: input.rawData },
      ]);
      return { ...input, analise: response.text };
    },
  },

  {
    name: 'gerar-relatorio',
    description: 'Gera relatório formatado',
    execute: async (input, context) => {
      log.info('📝 Gerando relatório...');
      const llm = createProvider(context.provider);
      const response = await llm.chat([
        { role: 'system', content: 'Gere um relatório profissional em markdown.' },
        { role: 'user', content: `Análise: ${input.analise}` },
      ]);
      return { ...input, relatorio: response.text };
    },
  },

  {
    name: 'salvar',
    description: 'Salva o relatório em disco',
    execute: async (input) => {
      const outPath = input.outputPath || 'relatorio.md';
      writeFileSync(outPath, input.relatorio);
      log.info(`💾 Salvo em ${outPath}`);
      return { path: outPath, tamanho: input.relatorio.length };
    },
  },
];
```

### 3. Execute

```bash
node workflow.js dados.csv

# Ou via código
import { runWorkflow } from './workflow.js';
const result = await runWorkflow(
  { filePath: 'dados.csv', outputPath: 'relatorio.md' },
  { provider: 'claude' }
);
```

## Patterns Comuns

### ETL (Extract, Transform, Load)
```
[ler arquivo] → [limpar dados] → [processar com LLM] → [salvar resultado]
```

### Multi-LLM
```
[gerar com Claude] → [revisar com GPT] → [validar com Gemini] → [output final]
```

### Fan-out / Fan-in
```
[input] → [step A] ─┐
                     ├→ [combinar] → [output]
[input] → [step B] ─┘
```

Para fan-out, use `Promise.all` dentro de um step:

```javascript
{
  name: 'paralelo',
  execute: async (input, context) => {
    const llm = createProvider(context.provider);
    const [resA, resB] = await Promise.all([
      llm.chat([{ role: 'user', content: `Perspectiva A: ${input.query}` }]),
      llm.chat([{ role: 'user', content: `Perspectiva B: ${input.query}` }]),
    ]);
    return { ...input, perspectivas: [resA.text, resB.text] };
  },
}
```

## Tratamento de Erros

Adicione try/catch nos steps críticos:

```javascript
{
  name: 'step-seguro',
  execute: async (input, context) => {
    try {
      // lógica principal
      return { ...input, ok: true };
    } catch (err) {
      log.error(`Falha: ${err.message}`);
      return { ...input, ok: false, error: err.message };
    }
  },
}
```

## Dicas

- Mantenha steps pequenos e com responsabilidade única
- O `context` é compartilhado entre todos os steps (use para configs)
- Cada step deve retornar um objeto (merge com spread `...input`)
- Use logs em cada step para acompanhar a execução
- Teste steps individualmente antes de rodar o pipeline completo
