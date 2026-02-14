#!/usr/bin/env node
/**
 * scaffold.js — Cria novos componentes a partir dos templates
 *
 * Uso:
 *   node tools/scaffold.js project meu-projeto
 *   node tools/scaffold.js agent meu-agente
 *   node tools/scaffold.js skill minha-skill
 *   node tools/scaffold.js mcp-server meu-server
 *   node tools/scaffold.js workflow meu-workflow
 */

import { cpSync, mkdirSync, readFileSync, writeFileSync, existsSync } from 'fs';
import { resolve, dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');

const TYPES = {
  project:      { template: 'projects/_template',     dest: 'projects' },
  agent:        { template: 'agents/_template',        dest: 'agents' },
  skill:        { template: 'skills/_template',        dest: 'skills' },
  'mcp-server': { template: 'mcp-servers/_template',   dest: 'mcp-servers' },
  workflow:     { template: 'workflows/_template',     dest: 'workflows' },
};

const [,, type, name] = process.argv;

if (!type || !name) {
  console.log(`
  🛠️  Claude Workspace Scaffolder

  Uso: node tools/scaffold.js <type> <name>

  Tipos disponíveis:
    project      Novo projeto completo
    agent        Novo agente de IA
    skill        Nova skill reutilizável
    mcp-server   Novo MCP server
    workflow     Novo workflow/pipeline
  `);
  process.exit(0);
}

if (!TYPES[type]) {
  console.error(`❌ Tipo "${type}" inválido. Use: ${Object.keys(TYPES).join(', ')}`);
  process.exit(1);
}

const { template, dest } = TYPES[type];
const templatePath = resolve(ROOT, template);
const destPath = resolve(ROOT, dest, name);

if (existsSync(destPath)) {
  console.error(`❌ "${dest}/${name}" já existe!`);
  process.exit(1);
}

// Copia template
cpSync(templatePath, destPath, { recursive: true });

// Substitui placeholders nos arquivos
function replaceInFiles(dir) {
  const { readdirSync, statSync } = await import('fs');
  // Simplified: replace {{NAME}} placeholders
  const entries = readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = join(dir, entry.name);
    if (entry.isDirectory()) {
      replaceInFiles(fullPath);
    } else {
      try {
        let content = readFileSync(fullPath, 'utf-8');
        if (content.includes('{{NAME}}') || content.includes('{{name}}')) {
          content = content.replace(/\{\{NAME\}\}/g, name);
          content = content.replace(/\{\{name\}\}/g, name);
          writeFileSync(fullPath, content);
        }
      } catch { /* binary file, skip */ }
    }
  }
}

console.log(`✅ ${type} "${name}" criado em ${dest}/${name}/`);
console.log(`   cd ${dest}/${name} && npm install`);
