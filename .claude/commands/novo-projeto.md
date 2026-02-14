Crie um novo projeto no workspace.

Pergunte ao usuário:
1. **Nome do projeto** (kebab-case)
2. **Descrição** — o que o projeto faz
3. **Provider preferido** — claude, openai, gemini ou ollama (padrão: claude)

Execute o scaffold:
```bash
node tools/scaffold.js project <nome>
cd projects/<nome>
npm install
```

Depois edite o `src/index.js` e `README.md` baseado na descrição do usuário.
Crie um código inicial funcional que demonstre o projeto com o provider escolhido.
Use `loadEnv()` e `createLogger()` do core. Importe o provider via `createProvider()`.
