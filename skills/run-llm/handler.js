/**
 * Skill: run-llm
 *
 * Executa prompts em qualquer LLM configurado (Claude, OpenAI, Gemini, Ollama).
 * Ideal para economizar tokens usando modelos locais para tarefas simples.
 */

import { createProvider } from '../../core/llm/index.js';
import { loadEnv } from '../../core/utils/index.js';
import { fileURLToPath } from 'url';
import { resolve } from 'path';

loadEnv();

/**
 * Executa um prompt em um LLM específico
 * @param {string} prompt - Pergunta ou instrução para o LLM
 * @param {Object} options - Configurações
 * @param {string} [options.provider='ollama'] - Provider: 'claude', 'openai', 'gemini', 'ollama'
 * @param {string} [options.model] - Modelo específico (opcional)
 * @param {number} [options.temperature] - Criatividade (0-1, opcional)
 * @param {boolean} [options.verbose=false] - Mostrar detalhes da execução
 * @returns {Promise<Object>} { text, usage, model, provider }
 */
export async function execute(prompt, options = {}) {
  const {
    provider = 'ollama',
    model,
    temperature,
    verbose = false,
  } = options;

  if (!prompt || typeof prompt !== 'string') {
    throw new Error('Prompt é obrigatório e deve ser uma string');
  }

  if (verbose) {
    console.log(`\n🤖 Executando com ${provider}${model ? ` (${model})` : ''}...`);
  }

  try {
    const startTime = Date.now();

    const llm = createProvider(provider, model ? { model } : {});

    const response = await llm.chat([
      { role: 'user', content: prompt },
    ], temperature !== undefined ? { temperature } : {});

    const duration = Date.now() - startTime;

    if (verbose) {
      console.log(`✅ Concluído em ${duration}ms`);
      if (response.usage) {
        console.log(`📊 Tokens: ${response.usage.total_tokens || 'N/A'}`);
      }
    }

    return {
      text: response.text,
      usage: response.usage || {},
      model: response.model || model || 'unknown',
      provider,
      duration,
    };
  } catch (error) {
    throw new Error(`Erro ao executar com ${provider}: ${error.message}`);
  }
}

/**
 * Helper para uso via CLI
 */
export async function cli() {
  const args = process.argv.slice(2);

  // Parse arguments
  let prompt = '';
  let provider = 'ollama';
  let model = null;
  let temperature = null;
  let verbose = false;

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];

    if (arg === '--provider' && args[i + 1]) {
      provider = args[++i];
    } else if (arg === '--model' && args[i + 1]) {
      model = args[++i];
    } else if (arg === '--temperature' && args[i + 1]) {
      temperature = parseFloat(args[++i]);
    } else if (arg === '--verbose' || arg === '-v') {
      verbose = true;
    } else if (!arg.startsWith('--')) {
      prompt += (prompt ? ' ' : '') + arg;
    }
  }

  if (!prompt) {
    console.log(`
🤖 run-llm — Execute prompts em qualquer LLM

Uso:
  node handler.js "seu prompt aqui" [opções]

Opções:
  --provider <nome>     Provider: claude, openai, gemini, ollama (padrão: ollama)
  --model <nome>        Modelo específico (usa padrão do provider)
  --temperature <0-1>   Criatividade (opcional)
  --verbose, -v         Mostrar detalhes da execução

Exemplos:
  node handler.js "Explique recursão"
  node handler.js "Refatore para ES6" --provider openai
  node handler.js "Analise este bug" --provider ollama --model gpt-oss:20b -v
    `);
    process.exit(0);
  }

  try {
    const result = await execute(prompt, { provider, model, temperature, verbose });

    console.log('\n' + result.text + '\n');

    if (verbose) {
      console.log(`\n--- Metadata ---`);
      console.log(`Provider: ${result.provider}`);
      console.log(`Model: ${result.model}`);
      console.log(`Duration: ${result.duration}ms`);
      if (result.usage.total_tokens) {
        console.log(`Tokens: ${result.usage.total_tokens}`);
      }
    }
  } catch (error) {
    console.error(`\n❌ ${error.message}\n`);
    process.exit(1);
  }
}

// Se executado diretamente (não importado)
const isMainModule = process.argv[1] && resolve(fileURLToPath(import.meta.url)) === resolve(process.argv[1]);
if (isMainModule) {
  cli();
}
