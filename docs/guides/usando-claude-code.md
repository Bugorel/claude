# Guia: Usando com Claude Code

## O que é Claude Code?

Claude Code é uma ferramenta de terminal que conecta o Claude diretamente
ao seu sistema de arquivos. Ele lê o `CLAUDE.md` do workspace e entende
toda a estrutura, convenções e como criar componentes.

## Instalação

```bash
npm install -g @anthropic-ai/claude-code
```

Requer Node.js >= 18 e uma API key da Anthropic.

## Iniciando

```bash
cd "E:\Claude"
claude
```

O Claude Code lê automaticamente:
- `CLAUDE.md` — Entende a estrutura e convenções
- `.claude/settings.json` — Permissões configuradas
- `.claude/commands/` — Slash commands disponíveis

## Slash Commands

Digite `/` para ver a lista completa. Os principais:

### Criação
- `/novo-projeto` — Cria projeto com scaffold + código inicial
- `/novo-agente` — Cria agente com tools e system prompt
- `/nova-skill` — Cria skill com SKILL.md + handler
- `/novo-mcp` — Cria MCP server com tools e resources
- `/novo-workflow` — Cria pipeline com steps encadeados

### Gerenciamento
- `/status` — Dashboard com contagem de componentes e status dos providers
- `/listar` — Lista todos os componentes com descrição
- `/config` — Ver/editar configurações (providers, settings, env)
- `/deploy-mcp` — Registrar MCP server no Claude Desktop
- `/test-connections` — Testar todos os LLM providers

### Utilidade
- `/docs` — Navegar documentação
- `/help` — Lista de comandos
- `/scaffold` — Wizard genérico de criação

## Usando Linguagem Natural

Não precisa decorar comandos. Peça diretamente:

```
> cria um projeto que busca preços de bitcoin a cada hora

Claude Code vai:
1. Rodar o scaffold: node tools/scaffold.js project bitcoin-tracker
2. Instalar dependências
3. Escrever src/index.js com a lógica de fetch + cron
4. Configurar o provider padrão
5. Atualizar README.md
```

```
> faz um agente que monitora meus emails e cria resumos diários

Claude Code vai:
1. Criar agents/email-monitor/
2. Definir tools: ler_emails, categorizar, resumir, salvar
3. Configurar system prompt com o objetivo
4. Criar o loop observe-think-act
```

```
> cria um MCP server que dá acesso ao meu banco de dados SQLite

Claude Code vai:
1. Criar mcp-servers/sqlite-tools/
2. Instalar better-sqlite3
3. Implementar tools: query, listar_tabelas, descrever_tabela
4. Registrar em config/mcp-servers.json
5. Gerar o bloco JSON para o Claude Desktop
```

## Fluxo de Trabalho Típico

```
1. Abra o terminal
2. cd "E:\Claude" && claude
3. /status                          → Veja o estado atual
4. "cria um agente de pesquisa"     → Claude Code cria tudo
5. "testa o agente com uma query"   → Claude Code executa
6. "ajusta o prompt do agente"      → Claude Code edita
7. "faz commit das mudanças"        → Claude Code commita
```

## Editando Código Existente

```
> abre o agente pesquisador e adiciona uma tool de web scraping
> muda o provider do workflow para usar gemini
> corrige o bug no MCP server de notas
> adiciona testes unitários no projeto bitcoin
```

O Claude Code sabe navegar a estrutura e editar diretamente.

## Dicas

- Use `/status` frequentemente para ver o estado do workspace
- Peça coisas em português mesmo — o Claude Code entende perfeitamente
- Se algo falhar, peça para ver os logs: "mostra o output do último comando"
- Use Git via Claude Code: "faz commit das mudanças" / "cria uma branch"
- Combine componentes: "usa a skill de resumo dentro do agente pesquisador"
