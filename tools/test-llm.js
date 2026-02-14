#!/usr/bin/env node
/**
 * test-llm.js — Testa conexão com os LLM providers
 *
 * Uso:
 *   node tools/test-llm.js                    # Testa todos
 *   node tools/test-llm.js --provider claude   # Testa um específico
 */

import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

// Load .env
import { loadEnv } from '../core/utils/index.js';
loadEnv(resolve(__dirname, '../.env'));

import { createProvider, testAllProviders } from '../core/llm/index.js';

const args = process.argv.slice(2);
const providerFlag = args.indexOf('--provider');
const specificProvider = providerFlag !== -1 ? args[providerFlag + 1] : null;

console.log('🔌 Testando conexão com LLM providers...\n');

async function run() {
  if (specificProvider) {
    try {
      const provider = createProvider(specificProvider);
      const result = await provider.testConnection();
      const icon = result.ok ? '✅' : '❌';
      console.log(`${icon} ${specificProvider}: ${result.message} (${result.latencyMs}ms)`);
    } catch (err) {
      console.log(`❌ ${specificProvider}: ${err.message}`);
    }
  } else {
    const results = await testAllProviders();
    for (const [name, result] of Object.entries(results)) {
      const icon = result.ok ? '✅' : '❌';
      console.log(`${icon} ${name.padEnd(10)} ${result.message} (${result.latencyMs}ms)`);
    }
  }
  console.log('\nDone.');
}

run().catch(console.error);
