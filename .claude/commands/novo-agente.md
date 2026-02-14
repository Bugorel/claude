Crie um novo agente de IA no workspace.

Pergunte ao usuário:
1. **Nome do agente** (kebab-case)
2. **Objetivo** — o que o agente deve fazer
3. **Ferramentas** — quais tools o agente precisa (buscar web, ler arquivo, calcular, chamar API, etc.)
4. **Provider** — claude, openai, gemini ou ollama (padrão: claude)

Execute o scaffold:
```bash
node tools/scaffold.js agent <nome>
cd agents/<nome>
npm install
```

Depois edite `agent.js`:
- Crie as tools personalizadas baseadas no pedido
- Ajuste o SYSTEM_PROMPT com a personalidade e objetivo do agente
- Configure maxSteps adequado à complexidade
- Adicione README.md com instruções de uso

O agente deve seguir o padrão observe-think-act do template.
Cada tool deve ter: description, parameters, execute.
O agente responde em JSON `{"tool":"nome","args":{...}}`.
Use a tool "done" para finalizar.
