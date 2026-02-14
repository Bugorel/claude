import { readFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

/**
 * Carrega .env do workspace root
 */
export function loadEnv(envPath) {
  const path = envPath || resolve(__dirname, '../../.env');
  try {
    const content = readFileSync(path, 'utf-8');
    for (const line of content.split('\n')) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const [key, ...valueParts] = trimmed.split('=');
      const value = valueParts.join('=').trim();
      if (key && value && !process.env[key.trim()]) {
        process.env[key.trim()] = value;
      }
    }
  } catch { /* .env not found, skip */ }
}

/**
 * Carrega JSON com segurança
 */
export function loadJson(filePath) {
  try {
    return JSON.parse(readFileSync(filePath, 'utf-8'));
  } catch (err) {
    console.error(`Erro ao carregar ${filePath}: ${err.message}`);
    return null;
  }
}

/**
 * Logger simples com níveis
 */
export function createLogger(prefix = '') {
  const level = (process.env.LOG_LEVEL || 'info').toLowerCase();
  const levels = { debug: 0, info: 1, warn: 2, error: 3 };
  const current = levels[level] ?? 1;
  const tag = prefix ? `[${prefix}]` : '';

  return {
    debug: (...args) => current <= 0 && console.log(`🔍 ${tag}`, ...args),
    info: (...args) => current <= 1 && console.log(`ℹ️  ${tag}`, ...args),
    warn: (...args) => current <= 2 && console.warn(`⚠️  ${tag}`, ...args),
    error: (...args) => current <= 3 && console.error(`❌ ${tag}`, ...args),
  };
}
