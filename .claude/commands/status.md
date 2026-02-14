Mostre o status completo do workspace.

Execute os seguintes checks e apresente um relatório:

1. **Componentes existentes** — liste quantos projects, agents, skills, mcp-servers e workflows existem
   (conte pastas dentro de cada diretório, excluindo _template e examples)

2. **LLM Providers** — rode `node tools/test-llm.js` e mostre quais estão funcionando

3. **Configuração** — verifique se `.env` existe e tem as keys configuradas
   (não mostre as keys, apenas indique ✅ ou ❌ para cada provider)

4. **Node.js** — verifique a versão com `node --version`

5. **Dependências** — verifique se `node_modules` existe na raiz

Formate como um dashboard limpo:

```
📊 Claude Workspace Status
━━━━━━━━━━━━━━━━━━━━━━━━━
📁 Projects:    2
🤖 Agents:      1
⚡ Skills:      3
🔌 MCP Servers: 1
🔄 Workflows:   0

🔑 Providers:
   Claude  ✅ conectado (342ms)
   OpenAI  ✅ conectado (521ms)
   Gemini  ❌ API key não configurada
   Ollama  ❌ não está rodando

⚙️ Node.js: v20.10.0
📦 Deps: instaladas
```
