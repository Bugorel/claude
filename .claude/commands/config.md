Gerencie as configurações do workspace.

Se o usuário não especificar o que quer, mostre as configurações atuais:
- `config/settings.json` — settings gerais
- `config/llm-providers.json` — providers disponíveis e modelos
- `config/mcp-servers.json` — MCP servers registrados
- `.env` — variáveis de ambiente (mostre quais keys existem, NÃO os valores)

Se o usuário pedir para alterar algo, edite o arquivo correspondente.

Exemplos de pedidos:
- "muda o provider padrão para openai" → edita settings.json e .env
- "adiciona o modelo gpt-4.5 na lista" → edita llm-providers.json
- "registra meu MCP server novo" → edita mcp-servers.json
- "configura minha API key do Gemini" → edita .env (peça a key ao usuário)
- "muda o log level para debug" → edita settings.json e .env

NUNCA exiba valores de API keys. Apenas confirme que existem ou peça para configurar.
