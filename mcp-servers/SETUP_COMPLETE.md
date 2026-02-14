# ✅ MCP Servers - Setup Completo

> 3 MCPs de produtividade instalados e configurados

---

## 📦 O que foi instalado

### 1. WhatsApp MCP 🟢
- **Localização:** `mcp-servers/whatsapp/`
- **Status:** Dependências instaladas ✅
- **Próximo passo:** Autenticar com QR code
- **Linguagem:** TypeScript (Node.js)

**Funcionalidades:**
- Enviar/receber mensagens
- Buscar contatos
- Listar chats
- Histórico de conversas

---

### 2. Google Flights MCP ✈️
- **Localização:** `mcp-servers/google-flights/`
- **Status:** Dependências instaladas ✅
- **Próximo passo:** Pronto para uso
- **Linguagem:** Python

**Funcionalidades:**
- Buscar voos
- Planejar viagens
- Consultar aeroportos
- Comparar preços

---

### 3. Playwright MCP 🎭
- **Localização:** Global (npm)
- **Status:** Instalado ✅
- **Próximo passo:** Pronto para uso
- **Linguagem:** JavaScript (Microsoft Official)

**Funcionalidades:**
- Automação de navegadores
- Web scraping
- Screenshots
- Testes E2E
- Preenchimento de formulários

---

## 🚀 Como Usar

### Instalação Rápida (Windows)

```batch
# Execute o instalador automático
mcp-servers\install-all.bat
```

Ou manualmente:

```bash
# 1. WhatsApp
cd mcp-servers/whatsapp
npm install

# 2. Google Flights
cd ../google-flights
pip install -r requirements.txt

# 3. Playwright (já instalado)
npx @playwright/mcp@latest --help
```

---

## ⚙️ Configurar Claude Desktop

### 1. Localizar arquivo de configuração

**Windows:** `%APPDATA%\Claude\claude_desktop_config.json`
```batch
# Abrir diretório
start %APPDATA%\Claude
```

### 2. Adicionar configuração

Copie este conteúdo para o arquivo:

```json
{
  "mcpServers": {
    "whatsapp": {
      "command": "node",
      "args": ["E:\\Claude\\mcp-servers\\whatsapp\\src\\main.ts"]
    },
    "google-flights": {
      "command": "python",
      "args": ["E:\\Claude\\mcp-servers\\google-flights\\flights-mcp-server.py"],
      "env": {
        "PYTHONPATH": "E:\\Claude\\mcp-servers\\google-flights"
      }
    },
    "playwright": {
      "command": "npx",
      "args": ["@playwright/mcp@latest"]
    }
  }
}
```

**⚠️ IMPORTANTE:** Substitua `E:\\Claude` pelo caminho absoluto do SEU workspace!

### 3. Autenticar WhatsApp (primeira vez)

```bash
cd mcp-servers/whatsapp
node src/main.ts
```

- Um QR code será aberto no navegador
- Escaneie com WhatsApp no celular
- Aguarde sincronização (pode demorar)
- Feche o terminal quando sincronizar

### 4. Reiniciar Claude Desktop

Feche completamente e reabra o Claude Desktop.

---

## 🎯 Exemplos de Uso

### WhatsApp
```
"Envie 'Olá!' para Maria"
"Liste minhas últimas conversas"
"Busque mensagens sobre reunião"
```

### Google Flights
```
"Voos de São Paulo para Nova York em 15 de Maio"
"Crie um plano de viagem para Londres"
"Aeroportos em Tóquio"
```

### Playwright
```
"Acesse google.com e busque por 'Claude AI'"
"Extraia todos os h1 de github.com"
"Tire um screenshot de example.com"
```

---

## 📁 Estrutura de Arquivos

```
mcp-servers/
├── README.md                    # Documentação principal
├── SETUP_COMPLETE.md            # Este arquivo
├── install-all.bat              # Instalador automático (Windows)
├── claude-desktop-config-example.json  # Config gerada pelo instalador
│
├── whatsapp/
│   ├── WORKSPACE_SETUP.md       # Setup detalhado
│   ├── src/main.ts              # Entry point
│   ├── auth_info/               # Credenciais (git ignored)
│   └── data/whatsapp.db         # Mensagens (git ignored)
│
├── google-flights/
│   ├── WORKSPACE_SETUP.md       # Setup detalhado
│   ├── flights-mcp-server.py    # Entry point
│   └── requirements.txt         # Dependências Python
│
└── playwright/
    └── WORKSPACE_SETUP.md       # Setup detalhado
```

---

## 🐛 Troubleshooting Rápido

### WhatsApp não conecta
```bash
# Reset completo
cd mcp-servers/whatsapp
rm -rf auth_info/ data/
node src/main.ts
```

### Google Flights sem resultados
- Use aeroportos grandes (GRU, JFK, LAX, LHR)
- Verifique que a data está no futuro

### Playwright não encontrado
```bash
npm install -g @playwright/mcp
```

### Claude Desktop não detecta MCPs
1. Caminhos devem ser **absolutos** (não relativos)
2. Comandos (`node`, `python`, `npx`) devem estar no PATH
3. Reinicie Claude Desktop COMPLETAMENTE

---

## 📚 Documentação Detalhada

Para configuração avançada, veja:

- [WhatsApp Setup](./whatsapp/WORKSPACE_SETUP.md)
- [Google Flights Setup](./google-flights/WORKSPACE_SETUP.md)
- [Playwright Setup](./playwright/WORKSPACE_SETUP.md)
- [README Principal](./README.md)

---

## 🔗 Registry Central

Todas as configurações estão registradas em:
```
config/mcp-servers.json
```

---

## ✅ Checklist de Setup

- [x] WhatsApp MCP copiado e dependências instaladas
- [x] Google Flights MCP copiado e dependências instaladas
- [x] Playwright MCP instalado globalmente
- [x] Documentação criada para cada MCP
- [x] README principal criado
- [x] config/mcp-servers.json atualizado
- [x] Script de instalação automática criado
- [ ] **Seu próximo passo:** Autenticar WhatsApp
- [ ] **Seu próximo passo:** Configurar Claude Desktop
- [ ] **Seu próximo passo:** Reiniciar Claude Desktop

---

## 🎉 Tudo Pronto!

Seus MCPs estão instalados e prontos para uso. Siga os próximos passos acima para finalizar.

**Precisa de ajuda?**
- Veja troubleshooting em: `mcp-servers/README.md`
- Documentação de cada MCP nos arquivos `WORKSPACE_SETUP.md`

---

**Data de Setup:** 14/02/2026
**MCPs Instalados:** 3
**Status:** ✅ Configurado
