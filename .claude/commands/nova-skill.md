Crie uma nova skill reutilizável no workspace.

Pergunte ao usuário:
1. **Nome da skill** (kebab-case)
2. **O que faz** — descrição da funcionalidade
3. **Exemplos** — input/output esperados

Execute o scaffold:
```bash
node tools/scaffold.js skill <nome>
```

Depois edite:
- `SKILL.md` com instruções detalhadas, formato de saída e exemplos (few-shot)
- `handler.js` com pré/pós-processamento se necessário
- `README.md` documentando uso e integração

A skill deve funcionar tanto standalone quanto importada por agentes/workflows.
O SKILL.md é usado como system prompt — seja específico e inclua exemplos.
