#!/usr/bin/env node
/**
 * validate-mcp.js — Valida estrutura de um MCP server
 *
 * Uso: node tools/validate-mcp.js mcp-servers/meu-server
 */

import { existsSync, readFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');

const [,, serverPath] = process.argv;

if (!serverPath) {
  console.log('Uso: node tools/validate-mcp.js <caminho-do-server>');
  process.exit(0);
}

const fullPath = resolve(ROOT, serverPath);
let errors = 0;

function check(condition, label) {
  if (condition) {
    console.log(`  ✅ ${label}`);
  } else {
    console.log(`  ❌ ${label}`);
    errors++;
  }
}

console.log(`\n🔍 Validando MCP Server: ${serverPath}\n`);

check(existsSync(fullPath), 'Diretório existe');
check(existsSync(resolve(fullPath, 'package.json')), 'package.json presente');
check(existsSync(resolve(fullPath, 'src/index.js')), 'src/index.js (entry point) presente');
check(existsSync(resolve(fullPath, 'README.md')), 'README.md presente');

// Valida package.json
const pkgPath = resolve(fullPath, 'package.json');
if (existsSync(pkgPath)) {
  const pkg = JSON.parse(readFileSync(pkgPath, 'utf-8'));
  check(pkg.name, 'package.json tem "name"');
  check(pkg.type === 'module', 'package.json tem type: "module"');
  check(pkg.dependencies?.['@modelcontextprotocol/sdk'], 'Depende de @modelcontextprotocol/sdk');
}

console.log(`\n${errors === 0 ? '✅ Tudo OK!' : `⚠️  ${errors} problema(s) encontrado(s)`}\n`);
process.exit(errors > 0 ? 1 : 0);
