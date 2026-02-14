# API Reference: Utilitários (core/utils)

## `loadEnv(envPath?)`

Carrega variáveis de um arquivo `.env` para `process.env`.

**Import:**
```javascript
import { loadEnv } from './core/utils/index.js';
```

**Parâmetros:**

| Parâmetro | Tipo     | Default              | Descrição              |
|-----------|----------|----------------------|------------------------|
| `envPath` | `string` | `<workspace>/.env`   | Caminho do arquivo .env|

**Comportamento:**
- Lê o arquivo linha por linha
- Ignora linhas em branco e comentários (`#`)
- Faz split em `=` (suporta `=` no valor)
- Não sobrescreve variáveis já existentes em `process.env`

**Exemplo:**
```javascript
loadEnv();                        // Carrega .env do workspace
loadEnv('/path/to/.env.local');   // Carrega .env customizado
```

---

## `loadJson(filePath)`

Carrega e parseia um arquivo JSON com tratamento de erro.

**Parâmetros:**

| Parâmetro  | Tipo     | Descrição               |
|-----------|----------|--------------------------|
| `filePath`| `string` | Caminho absoluto do JSON |

**Retorno:** `Object | null` — Objeto parseado ou `null` em caso de erro.

**Exemplo:**
```javascript
import { loadJson } from './core/utils/index.js';

const config = loadJson('./config/settings.json');
if (!config) {
  console.error('Falha ao carregar config');
}
```

---

## `createLogger(prefix?)`

Cria um logger com níveis de severidade e formatação.

**Parâmetros:**

| Parâmetro | Tipo     | Default | Descrição                    |
|-----------|----------|---------|------------------------------|
| `prefix`  | `string` | `''`    | Prefixo exibido em cada log  |

**Retorno:** Objeto com métodos `debug`, `info`, `warn`, `error`.

**Nível de log:** Controlado por `LOG_LEVEL` no `.env` (default: `info`).

| Nível  | Mostra                           | Emoji |
|--------|----------------------------------|-------|
| debug  | debug + info + warn + error      | 🔍    |
| info   | info + warn + error              | ℹ️     |
| warn   | warn + error                     | ⚠️     |
| error  | apenas error                     | ❌    |

**Exemplo:**
```javascript
import { createLogger } from './core/utils/index.js';

const log = createLogger('meu-modulo');

log.debug('Detalhe técnico');      // 🔍 [meu-modulo] Detalhe técnico
log.info('Operação realizada');    // ℹ️  [meu-modulo] Operação realizada
log.warn('Atenção!');              // ⚠️  [meu-modulo] Atenção!
log.error('Algo deu errado');      // ❌ [meu-modulo] Algo deu errado
```

---

# API Reference: CLI (tools/)

## `scaffold.js`

Cria novos componentes a partir dos templates.

**Uso:**
```bash
node tools/scaffold.js <type> <name>
```

**Tipos:**

| Tipo         | Template usado               | Destino         |
|-------------|------------------------------|-----------------|
| `project`   | `projects/_template/`        | `projects/`     |
| `agent`     | `agents/_template/`          | `agents/`       |
| `skill`     | `skills/_template/`          | `skills/`       |
| `mcp-server`| `mcp-servers/_template/`     | `mcp-servers/`  |
| `workflow`  | `workflows/_template/`       | `workflows/`    |

**O que faz:**
1. Copia a pasta `_template/` para o destino com o nome fornecido
2. Substitui `{{NAME}}` em todos os arquivos pelo nome real
3. Falha se o destino já existir

**Exemplos:**
```bash
node tools/scaffold.js project minha-api
node tools/scaffold.js agent pesquisador
node tools/scaffold.js skill tradutor
node tools/scaffold.js mcp-server github-tools
node tools/scaffold.js workflow etl-pipeline
```

---

## `test-llm.js`

Testa conexão com os LLM providers.

**Uso:**
```bash
node tools/test-llm.js                      # Testa todos
node tools/test-llm.js --provider claude     # Testa específico
```

---

## `validate-mcp.js`

Valida a estrutura de um MCP server.

**Uso:**
```bash
node tools/validate-mcp.js mcp-servers/meu-server
```

Verifica: `package.json`, `src/index.js`, dependência do SDK MCP.
