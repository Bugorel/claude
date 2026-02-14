Teste a conexão com os LLM providers configurados.

Execute:
```bash
node tools/test-llm.js
```

Mostre os resultados indicando para cada provider:
- ✅ Conectado (latência em ms)
- ❌ Falhou (motivo: key ausente, timeout, server offline, etc.)

Se algum provider falhar, sugira como corrigir:
- Key ausente → "Configure ANTHROPIC_API_KEY no .env"
- Ollama offline → "Inicie o Ollama com: ollama serve"
- Timeout → "Verifique sua conexão de internet"

Se o usuário quiser testar um provider específico:
```bash
node tools/test-llm.js --provider claude
```
