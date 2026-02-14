# Exemplo: Workflow de Resumo Multi-LLM

Um pipeline que lê um texto, gera resumos com 2 providers diferentes e
produz uma versão final combinada.

## Criando

```bash
node tools/scaffold.js workflow resumo-comparativo
```

## Código: `workflows/resumo-comparativo/workflow.js`

```javascript
import { createProvider } from '../../core/llm/index.js';
import { loadEnv, createLogger } from '../../core/utils/index.js';
import { readFileSync, writeFileSync } from 'fs';

loadEnv();
const log = createLogger('workflow:resumo-comparativo');

const steps = [
  {
    name: 'ler-input',
    description: 'Lê o texto de entrada (arquivo ou string)',
    execute: async (input) => {
      log.info('📥 Lendo input...');
      let texto = input.texto;
      if (input.filePath) {
        texto = readFileSync(input.filePath, 'utf-8');
      }
      log.info(`   ${texto.length} caracteres lidos`);
      return { ...input, texto };
    },
  },

  {
    name: 'resumo-provider-a',
    description: 'Gera resumo com primeiro provider',
    execute: async (input) => {
      const providerA = input.providers?.[0] || 'claude';
      log.info(`🤖 Resumindo com ${providerA}...`);
      const llm = createProvider(providerA);
      const res = await llm.chat([
        { role: 'system', content: 'Faça um resumo conciso em 3 parágrafos.' },
        { role: 'user', content: input.texto },
      ], { maxTokens: 500 });
      return { ...input, resumoA: res.text, providerA };
    },
  },

  {
    name: 'resumo-provider-b',
    description: 'Gera resumo com segundo provider',
    execute: async (input) => {
      const providerB = input.providers?.[1] || 'openai';
      log.info(`🤖 Resumindo com ${providerB}...`);
      const llm = createProvider(providerB);
      const res = await llm.chat([
        { role: 'system', content: 'Faça um resumo conciso em 3 parágrafos.' },
        { role: 'user', content: input.texto },
      ], { maxTokens: 500 });
      return { ...input, resumoB: res.text, providerB };
    },
  },

  {
    name: 'combinar',
    description: 'Combina os dois resumos em uma versão final refinada',
    execute: async (input) => {
      log.info('🔀 Combinando resumos...');
      const llm = createProvider('claude');
      const res = await llm.chat([
        {
          role: 'system',
          content: 'Você recebe dois resumos do mesmo texto, feitos por modelos diferentes. '
            + 'Combine-os em um resumo final que capture o melhor de ambos. '
            + 'Máximo 3 parágrafos.',
        },
        {
          role: 'user',
          content: `Resumo de ${input.providerA}:\n${input.resumoA}\n\n`
            + `Resumo de ${input.providerB}:\n${input.resumoB}`,
        },
      ], { maxTokens: 600 });
      return { ...input, resumoFinal: res.text };
    },
  },

  {
    name: 'salvar',
    description: 'Salva o resultado em arquivo markdown',
    execute: async (input) => {
      const output = [
        `# Resumo Comparativo`,
        ``,
        `## Resumo Final (combinado)`,
        input.resumoFinal,
        ``,
        `---`,
        ``,
        `## Resumo por ${input.providerA}`,
        input.resumoA,
        ``,
        `## Resumo por ${input.providerB}`,
        input.resumoB,
        ``,
        `---`,
        `*Gerado em ${new Date().toISOString()}*`,
      ].join('\n');

      const outPath = input.outputPath || 'resumo-comparativo.md';
      writeFileSync(outPath, output);
      log.info(`💾 Salvo em ${outPath}`);
      return { path: outPath, tamanho: output.length };
    },
  },
];

// Runner
async function run(initialInput) {
  let data = initialInput;
  log.info(`🚀 Iniciando (${steps.length} steps)`);

  for (const [i, step] of steps.entries()) {
    log.info(`── Step ${i + 1}/${steps.length}: ${step.name} ──`);
    data = await step.execute(data);
  }

  log.info('✅ Concluído');
  return data;
}

// Entry point
const input = {
  filePath: process.argv[2],                           // arquivo de texto
  texto: process.argv[2] ? undefined : 'Texto de exemplo para resumo.',
  providers: ['claude', 'openai'],                     // providers a comparar
  outputPath: process.argv[3] || 'resumo-comparativo.md',
};

run(input).then(r => console.log('📋 Resultado:', r)).catch(console.error);
```

## Executando

```bash
# Com arquivo
node workflow.js artigo.txt resultado.md

# Sem arquivo (usa texto de exemplo)
node workflow.js
```

## Saída esperada

```
ℹ️  [workflow:resumo-comparativo] 🚀 Iniciando (5 steps)
ℹ️  ── Step 1/5: ler-input ──
ℹ️  📥 Lendo input... (3240 caracteres)
ℹ️  ── Step 2/5: resumo-provider-a ──
ℹ️  🤖 Resumindo com claude...
ℹ️  ── Step 3/5: resumo-provider-b ──
ℹ️  🤖 Resumindo com openai...
ℹ️  ── Step 4/5: combinar ──
ℹ️  🔀 Combinando resumos...
ℹ️  ── Step 5/5: salvar ──
ℹ️  💾 Salvo em resumo-comparativo.md
ℹ️  ✅ Concluído
```

## Variação: Usar Ollama para economia

```javascript
const input = {
  texto: '...',
  providers: ['ollama', 'ollama'],  // 100% gratuito
};
```

Troque os modelos no `.env`:
```env
OLLAMA_BASE_URL=http://localhost:11434
```

Modelos sugeridos: `llama3.1` e `mistral` para comparar perspectivas diferentes.
