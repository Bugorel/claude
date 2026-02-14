# run-llm

Execute prompts em qualquer LLM configurado (Claude, OpenAI, Gemini, Ollama).

**Use Ollama (padrão) para economizar tokens em tarefas simples.**

## Como executar

Analise os argumentos fornecidos e execute o handler da skill:

```bash
cd skills/run-llm && node handler.js "<prompt>" --provider <provider> --verbose
```

### Parse de argumentos

- **Prompt**: Tudo que não começa com `--` é parte do prompt
- **--provider**: `claude`, `openai`, `gemini`, ou `ollama` (padrão: `ollama`)
- **--model**: Modelo específico (opcional)
- **--temperature**: Valor entre 0-1 (opcional)
- **--verbose**: Mostra detalhes da execução

### Exemplos de parse

Input: `/run-llm "Explique recursão"`
→ Comando: `node handler.js "Explique recursão"`

Input: `/run-llm Refatore este código para ES6 --provider openai`
→ Comando: `node handler.js "Refatore este código para ES6" --provider openai`

Input: `/run-llm Analise o erro TypeError --provider ollama --model gpt-oss:20b --verbose`
→ Comando: `node handler.js "Analise o erro TypeError" --provider ollama --model gpt-oss:20b --verbose`

## Depois de executar

Mostre:
1. A resposta do LLM
2. Se `--verbose`, mostre metadata (provider, model, duration, tokens)
3. Lembre o usuário que pode economizar tokens usando `--provider ollama` para tarefas simples

## Providers disponíveis

- **ollama** (padrão) - Local, gratuito, ideal para economizar tokens
- **claude** - Anthropic Claude, para raciocínio complexo
- **openai** - GPT-3.5/4, alternativa robusta
- **gemini** - Google Gemini

ARGUMENTS: {args}
