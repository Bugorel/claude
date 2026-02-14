Crie um novo componente no workspace.

Pergunte ao usuário:
1. **Tipo**: project, agent, skill, mcp-server ou workflow
2. **Nome**: nome em kebab-case (ex: meu-projeto)

Depois execute:
```bash
node tools/scaffold.js <tipo> <nome>
```

Se o scaffold funcionar, entre na pasta criada e rode `npm install`.
Depois mostre a estrutura criada e explique os próximos passos.

Se o usuário quiser algo mais customizado que o template padrão, crie manualmente
seguindo as convenções do CLAUDE.md mas adaptando ao pedido.
