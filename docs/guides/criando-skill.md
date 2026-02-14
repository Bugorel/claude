# Guia: Criando uma Skill

## O que é uma Skill?

Uma skill é um bloco reutilizável de lógica + prompt que pode ser usado por
agentes, projetos ou diretamente. Ela combina:

- **SKILL.md** — Instruções/prompt que guiam o LLM
- **handler.js** — Código que carrega o prompt e executa com um provider

Pense em skills como "especialidades" que qualquer agente pode importar.

## Passo a Passo

### 1. Crie a estrutura

```bash
node tools/scaffold.js skill resumidor
cd skills/resumidor
```

Estrutura gerada:

```
skills/resumidor/
├── SKILL.md      → Prompt e instruções da skill
└── handler.js    → Handler que executa a skill
```

### 2. Escreva o SKILL.md

Este é o coração da skill. O conteúdo é usado como `system prompt`:

```markdown
# Skill: Resumidor

## Descrição
Gera resumos concisos de textos longos.

## Instruções
1. Leia o texto fornecido completamente
2. Identifique os pontos principais
3. Gere um resumo com no máximo 3 parágrafos
4. Mantenha o tom original do texto
5. Destaque dados numéricos e nomes importantes

## Formato de saída
- Resumo em parágrafos (não use bullet points)
- Máximo 150 palavras
- Linguagem clara e direta

## Exemplos

### Input
[artigo longo sobre IA]

### Output
[resumo em 3 parágrafos]
```

### 3. Customize o handler (opcional)

O handler padrão já funciona, mas você pode adicionar lógica:

```javascript
import { createProvider } from '../../core/llm/index.js';
import { readFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const SKILL_PROMPT = readFileSync(resolve(__dirname, 'SKILL.md'), 'utf-8');

export async function execute(input, options = {}) {
  const llm = createProvider(options.provider);

  // Pré-processamento (opcional)
  const cleanInput = input.trim().slice(0, 10000); // limita tamanho

  const response = await llm.chat([
    { role: 'system', content: SKILL_PROMPT },
    { role: 'user', content: cleanInput },
  ], {
    temperature: options.temperature ?? 0.3, // mais determinístico
    maxTokens: options.maxTokens ?? 500,
  });

  // Pós-processamento (opcional)
  return response.text;
}
```

### 4. Use a skill

**Diretamente:**
```javascript
import { execute } from '../skills/resumidor/handler.js';
const resumo = await execute(textoLongo, { provider: 'claude' });
```

**Em um agente:**
```javascript
import { execute as resumir } from '../skills/resumidor/handler.js';

tools.resumir = {
  description: 'Resume um texto longo',
  parameters: { texto: { type: 'string' } },
  execute: async ({ texto }) => await resumir(texto),
};
```

**Em um workflow:**
```javascript
steps.push({
  name: 'resumir',
  execute: async (input) => {
    const { execute } = await import('../skills/resumidor/handler.js');
    return { ...input, resumo: await execute(input.texto) };
  },
});
```

## Padrões de Skill

### Skill de transformação
Recebe input → transforma → retorna output.
Ex: resumidor, tradutor, formatador.

### Skill de análise
Recebe dados → analisa → retorna insights.
Ex: analisador de sentimento, detector de tópicos.

### Skill de geração
Recebe contexto → gera conteúdo novo.
Ex: gerador de emails, criador de código.

## Dicas

- Seja específico no SKILL.md — quanto melhor o prompt, melhor o resultado
- Inclua exemplos no prompt para guiar o modelo (few-shot)
- Use temperatura baixa (0.1-0.3) para tarefas determinísticas
- Use temperatura alta (0.7-0.9) para tarefas criativas
- Teste a skill com diferentes providers para ver qual funciona melhor
