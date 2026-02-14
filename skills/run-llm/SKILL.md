# Skill: run-llm

Execute prompts em qualquer LLM configurado (Claude, OpenAI, Gemini, Ollama).

## Descrição

Esta skill permite rodar qualquer prompt/pergunta em um LLM de sua escolha, facilitando:
- **Economia de tokens**: Use Ollama (local/gratuito) para tarefas simples
- **Flexibilidade**: Escolha o melhor modelo para cada tarefa
- **Comparação**: Teste a mesma pergunta em diferentes LLMs

## Quando usar

- Executar análises ou gerações de código com modelos locais (economia)
- Testar respostas de diferentes LLMs para a mesma pergunta
- Processar tarefas em lote com o modelo mais adequado
- Prototipar sem custo usando Ollama

## Instruções

Execute a skill passando:
1. **Prompt/pergunta** como argumento principal
2. **--provider** (opcional): `claude`, `openai`, `gemini`, `ollama` (padrão: `ollama`)
3. **--model** (opcional): modelo específico (ex: `gpt-4o`, `gpt-oss:20b`)

A skill irá:
1. Conectar ao provider escolhido
2. Executar o prompt
3. Retornar a resposta completa

## Exemplos

### Uso básico (Ollama padrão)
```bash
/run-llm "Explique o que é recursão em JavaScript"
```

### Com provider específico
```bash
/run-llm "Refatore este código para ES6" --provider openai
```

### Com modelo específico
```bash
/run-llm "Analise este erro: TypeError..." --provider ollama --model gpt-oss:20b
```

## Parâmetros

| Parâmetro  | Tipo   | Obrigatório | Descrição                               |
|------------|--------|-------------|-----------------------------------------|
| prompt     | string | sim         | Pergunta ou instrução para o LLM        |
| --provider | string | não         | LLM a usar (padrão: `ollama`)           |
| --model    | string | não         | Modelo específico (usa padrão do provider) |

## Providers Disponíveis

- **ollama** (padrão) - Local, gratuito, rápido (requer Ollama rodando)
- **claude** - Anthropic Claude (requer ANTHROPIC_API_KEY)
- **openai** - GPT-3.5/4 (requer OPENAI_API_KEY)
- **gemini** - Google Gemini (requer GOOGLE_API_KEY)

## Notas

- Use Ollama para economizar tokens em tarefas mais simples
- Use Claude/OpenAI para tarefas complexas que exigem raciocínio avançado
- Certifique-se de que as API keys estejam configuradas no `.env`
- Para Ollama, certifique-se de que está rodando (`ollama serve`)
