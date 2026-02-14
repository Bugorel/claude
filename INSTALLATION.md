# 📦 Guia de Instalação Completo — Claude Workspace

> Passo a passo para configurar o workspace do zero em qualquer máquina.

---

## Pré-requisitos

Antes de começar, certifique-se de ter instalado:

### 1. Node.js (v18 ou superior)

**Windows:**
1. Baixe o instalador em: https://nodejs.org/
2. Execute o instalador (recomendado: versão LTS)
3. Verifique a instalação:
   ```bash
   node --version
   npm --version
   ```

**Linux (Ubuntu/Debian):**
```bash
curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -
sudo apt-get install -y nodejs
```

**macOS:**
```bash
brew install node
```

### 2. Git

**Windows:**
1. Baixe em: https://git-scm.com/download/win
2. Execute o instalador (use as opções padrão)
3. Verifique:
   ```bash
   git --version
   ```

**Linux:**
```bash
sudo apt-get install git
```

**macOS:**
```bash
brew install git
```

### 3. Ollama (Opcional - para LLMs locais)

**Windows:**
1. Baixe em: https://ollama.com/download/windows
2. Execute o instalador
3. Abra um terminal e inicie:
   ```bash
   ollama serve
   ```
4. Em outro terminal, baixe um modelo:
   ```bash
   ollama pull llama3.1
   ```

**Linux:**
```bash
curl -fsSL https://ollama.com/install.sh | sh
ollama serve &
ollama pull llama3.1
```

**macOS:**
```bash
brew install ollama
ollama serve &
ollama pull llama3.1
```

---

## Instalação do Workspace

### Passo 1: Clone o Repositório

```bash
# Windows (PowerShell ou CMD)
git clone https://github.com/vnfiora/claude.git E:\Claude
cd E:\Claude

# Linux/macOS
git clone https://github.com/vnfiora/claude.git ~/claude
cd ~/claude
```

### Passo 2: Instale Dependências Globais

```bash
# Na raiz do workspace
npm install
```

### Passo 3: Configure as API Keys

#### 3.1 Crie o arquivo .env

```bash
# Windows
copy .env.example .env

# Linux/macOS
cp .env.example .env
```

#### 3.2 Edite o .env com suas chaves

Abra o arquivo `.env` em um editor de texto e adicione suas API keys:

```env
# LLM Providers
ANTHROPIC_API_KEY=sk-ant-...          # Claude (obtenha em: https://console.anthropic.com/)
OPENAI_API_KEY=sk-...                 # OpenAI (obtenha em: https://platform.openai.com/api-keys)
GOOGLE_API_KEY=...                    # Gemini (obtenha em: https://makersuite.google.com/app/apikey)

# Ollama (local - não precisa de API key)
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=llama3.1

# Provider padrão (escolha um: claude, openai, gemini, ollama)
DEFAULT_PROVIDER=ollama
```

**Onde obter as API keys:**
- **Claude/Anthropic**: https://console.anthropic.com/ → API Keys
- **OpenAI**: https://platform.openai.com/api-keys → Create new secret key
- **Gemini**: https://makersuite.google.com/app/apikey → Create API key

> ⚠️ **Importante**: Nunca compartilhe ou faça commit do arquivo `.env`!

### Passo 4: Teste as Conexões

```bash
# Testar todos os providers configurados
node tools/test-llm.js

# Testar apenas um provider específico
node tools/test-llm.js --provider claude
node tools/test-llm.js --provider openai
node tools/test-llm.js --provider ollama
```

**Saída esperada:**
```
🔌 Testando conexão com LLM providers...

✅ claude: pong! 🏓 (1234ms)
✅ openai:  (987ms)
✅ ollama: Ollama rodando. Modelos: llama3.1 (45ms)

Done.
```

Se algum provider falhar:
- ❌ **Key ausente**: Configure a chave no `.env`
- ❌ **Ollama offline**: Execute `ollama serve` em outro terminal
- ❌ **Timeout**: Verifique sua conexão de internet

---

## Verificação da Instalação

### 1. Estrutura de Pastas

Verifique se a estrutura está correta:

```bash
# Windows
dir

# Linux/macOS
ls -la
```

Você deve ver:
```
.claude/         → Configurações do Claude Code
config/          → Configs globais
core/            → Bibliotecas compartilhadas
projects/        → Seus projetos
agents/          → Agentes de IA
skills/          → Skills reutilizáveis
mcp-servers/     → MCP servers
workflows/       → Pipelines de automação
tools/           → Scripts CLI
docs/            → Documentação
.env             → Suas API keys (criado por você)
```

### 2. Teste o Scaffold

Crie um projeto de teste:

```bash
node tools/scaffold.js project teste-install
cd projects/teste-install
npm install
```

### 3. Teste a Skill /run-llm

Se estiver usando Claude Code:

```bash
claude
```

No prompt do Claude Code:
```
/run-llm "Explique o que é recursão em uma frase"
```

Ou diretamente via CLI:
```bash
cd skills/run-llm
node handler.js "O que é recursão?" --provider ollama --verbose
```

---

## Configuração do Claude Code (Opcional)

Se você usa o Claude Code CLI:

### Windows
```powershell
# Adicione o workspace ao PATH do Claude Code
claude config set workspace.path "E:\Claude"
```

### Linux/macOS
```bash
# Adicione o workspace ao PATH do Claude Code
claude config set workspace.path ~/claude
```

### Slash Commands Disponíveis

Após configurar, você pode usar:
- `/scaffold` - Criar novos componentes
- `/run-llm` - Executar prompts em qualquer LLM
- `/test-connections` - Testar providers
- `/status` - Ver status do workspace
- `/help` - Lista todos os comandos

---

## Próximos Passos

Agora que está tudo instalado:

1. **Leia o Quick Start**: [QUICK_START.md](./QUICK_START.md)
2. **Explore a arquitetura**: [ARCHITECTURE.md](./ARCHITECTURE.md)
3. **Crie seu primeiro projeto**:
   ```bash
   node tools/scaffold.js project meu-primeiro-projeto
   cd projects/meu-primeiro-projeto
   npm install
   node index.js
   ```

4. **Experimente a skill /run-llm**:
   ```bash
   # Economize tokens usando Ollama
   /run-llm "Gere uma função JavaScript que valida email" --provider ollama

   # Use Claude para tarefas complexas
   /run-llm "Refatore este código para Clean Code" --provider claude
   ```

5. **Explore os exemplos**: [docs/examples/](./docs/examples/)

---

## Solução de Problemas Comuns

### Erro: "Cannot find module"
```bash
# Reinstale as dependências
npm install
```

### Erro: "ENOENT: no such file or directory .env"
```bash
# Crie o .env a partir do exemplo
copy .env.example .env  # Windows
cp .env.example .env    # Linux/macOS
```

### Ollama não responde
```bash
# Verifique se o Ollama está rodando
ollama serve

# Em outro terminal, teste
curl http://localhost:11434/api/tags
```

### API Key inválida
- Verifique se a key foi copiada corretamente (sem espaços)
- Confirme que a key está ativa no console do provider
- Reinicie o terminal após editar o .env

### Erro de permissão no Linux/macOS
```bash
# Dê permissão de execução aos scripts
chmod +x tools/*.js
```

---

## Desinstalação

Para remover completamente o workspace:

```bash
# Windows
cd ..
rmdir /s /q E:\Claude

# Linux/macOS
cd ..
rm -rf ~/claude
```

---

## Suporte

- 📖 **Documentação completa**: [README.md](./README.md)
- 🐛 **Reportar problemas**: https://github.com/vnfiora/claude/issues
- 💬 **Discussões**: https://github.com/vnfiora/claude/discussions

---

**Instalação concluída! 🎉**

Você está pronto para criar projetos, agentes, skills e muito mais com o Claude Workspace.
