Crie um novo workflow (pipeline de automação) no workspace.

Pergunte ao usuário:
1. **Nome do workflow** (kebab-case)
2. **Objetivo** — o que o pipeline faz de ponta a ponta
3. **Steps** — lista ordenada de etapas (ex: ler dados → processar → gerar relatório → salvar)
4. **Provider** — qual LLM usar nos steps que precisam (padrão: claude)

Execute o scaffold:
```bash
node tools/scaffold.js workflow <nome>
cd workflows/<nome>
npm install
```

Depois edite `workflow.js`:
- Crie cada step como `{ name, description, execute: async (input, context) => {...} }`
- Cada step recebe o output do anterior e retorna um objeto com spread `{ ...input, novosDados }`
- Steps que usam LLM devem chamar `createProvider(context.provider)`
- Use `createLogger()` para acompanhar a execução
- Adicione tratamento de erros em steps críticos

O workflow deve ser executável via CLI: `node workflow.js [args]`
E também exportar `runWorkflow()` para uso programático.
