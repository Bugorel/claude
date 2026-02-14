# MCP Servers - Produtividade e Automação

> MCPs instalados e configurados neste workspace

## 📦 Servidores Instalados

### 1. 🟢 WhatsApp MCP
**Status:** Configurado
**Tipo:** Produtividade
**Linguagem:** TypeScript

Integração completa com WhatsApp pessoal:
- Enviar e receber mensagens
- Buscar contatos e chats
- Histórico de conversas
- Contexto de mensagens

**[Ver configuração →](./whatsapp/WORKSPACE_SETUP.md)**

---

### 2. ✈️ Google Flights MCP
**Status:** Configurado
**Tipo:** Produtividade / Viagens
**Linguagem:** Python

Planejador de viagens profissional:
- Buscar voos (ida simples e round-trip)
- Criar planos de viagem completos
- Consultar aeroportos
- Comparar preços

**[Ver configuração →](./google-flights/WORKSPACE_SETUP.md)**

---

### 3. 🎭 Playwright MCP (Microsoft Official)
**Status:** Instalado
**Tipo:** Automação
**Linguagem:** JavaScript/TypeScript

Automação de navegadores:
- Web scraping
- Testes E2E
- Preenchimento de formulários
- Screenshots e PDFs
- Suporte a Chrome, Firefox, Safari, Edge

**[Ver configuração →](./playwright/WORKSPACE_SETUP.md)**

---

## 🚀 Quick Start

### 1. Instalar Dependências

```bash
# WhatsApp MCP
cd mcp-servers/whatsapp
npm install

# Google Flights MCP
cd ../google-flights
pip install -r requirements.txt

# Playwright MCP (já instalado globalmente)
npm list -g @playwright/mcp
```

### 2. Configurar no Claude Desktop

Edite: `%APPDATA%\Claude\claude_desktop_config.json` (Windows)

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

**⚠️ Importante:** Substitua `E:\\Claude` pelo caminho absoluto do seu workspace!

### 3. Primeira Execução

**WhatsApp:**
```bash
cd mcp-servers/whatsapp
node src/main.ts
# Escaneie o QR code com seu WhatsApp
```

**Google Flights:**
```bash
cd mcp-servers/google-flights
python flights-mcp-server.py
# Deve rodar sem erros
```

**Playwright:**
```bash
npx @playwright/mcp@latest --help
# Mostra as opções disponíveis
```

### 4. Reiniciar Claude Desktop

Feche completamente e reabra o Claude Desktop.

---

## 💡 Casos de Uso

### WhatsApp
```
"Envie 'Bom dia!' para João"
"Liste minhas últimas 10 conversas"
"Busque mensagens sobre reunião"
```

### Google Flights
```
"Busque voos de GRU para JFK em 15/05"
"Crie um plano de viagem para Londres"
"Aeroportos em Tóquio"
```

### Playwright
```
"Extraia todos os links de github.com/microsoft"
"Tire um screenshot de google.com"
"Preencha o formulário em example.com/contact"
```

---

## 🔧 Configuração Avançada

### WhatsApp - Armazenamento Local

Dados salvos localmente:
- `auth_info/` - Credenciais (não fazer commit!)
- `data/whatsapp.db` - Mensagens em SQLite

### Google Flights - Python Virtual Env (Opcional)

```bash
cd mcp-servers/google-flights
python -m venv venv
venv\Scripts\activate  # Windows
pip install -r requirements.txt
```

### Playwright - Opções Avançadas

```json
"playwright": {
  "command": "npx",
  "args": [
    "@playwright/mcp@latest",
    "--browser", "chromium",
    "--headless",
    "--viewport-size", "1920x1080",
    "--timeout", "60000"
  ]
}
```

---

## 🐛 Troubleshooting

### WhatsApp não conecta
1. Delete `auth_info/` e reconecte
2. Verifique que o caminho absoluto está correto no config
3. Veja logs em `wa-logs.txt` e `mcp-logs.txt`

### Google Flights não encontra voos
1. Use aeroportos grandes (GRU, JFK, LAX, LHR)
2. Verifique que a data está no futuro
3. Tente diferentes combinações de origem/destino

### Playwright não abre
1. Adicione `--headed` para ver o navegador
2. Verifique Node.js: `node --version`
3. Reinstale: `npm install -g @playwright/mcp`

### Claude Desktop não detecta MCPs
1. Verifique se os caminhos são **absolutos** (não relativos)
2. Confirme que os comandos (`node`, `python`, `npx`) estão no PATH
3. Reinicie completamente o Claude Desktop
4. Veja logs do Claude Desktop (varia por OS)

---

## 📊 Status de Instalação

| MCP | Dependências | Configurado | Testado |
|-----|-------------|-------------|---------|
| WhatsApp | ✅ Instaladas | ✅ Sim | ⏳ Pendente auth |
| Google Flights | ✅ Instaladas | ✅ Sim | ✅ Pronto |
| Playwright | ✅ Global | ✅ Sim | ✅ Pronto |

---

## 🔐 Segurança

**Dados Sensíveis:**
- WhatsApp: `auth_info/` e `data/` não são versionados
- Sempre use `.gitignore` para credenciais
- Não compartilhe QR codes ou tokens

**Permissões:**
- MCPs rodam com suas permissões de usuário
- Playwright pode acessar qualquer site (use com cuidado)
- WhatsApp tem acesso total às suas mensagens

---

## 📚 Documentação

Cada MCP tem documentação detalhada:
- [WhatsApp Setup](./whatsapp/WORKSPACE_SETUP.md)
- [Google Flights Setup](./google-flights/WORKSPACE_SETUP.md)
- [Playwright Setup](./playwright/WORKSPACE_SETUP.md)

**Registry centralizado:** [config/mcp-servers.json](../config/mcp-servers.json)

---

## 🔗 Links Úteis

### Repositórios Oficiais
- [WhatsApp MCP](https://github.com/jlucaso1/whatsapp-mcp-ts)
- [Google Flights MCP](https://github.com/yourusername/google-flights-mcp)
- [Playwright MCP](https://github.com/microsoft/playwright-mcp)

### MCP Protocol
- [MCP Documentation](https://modelcontextprotocol.io/)
- [MCP Servers Registry](https://github.com/modelcontextprotocol/servers)
- [Smithery (MCP Hub)](https://smithery.ai/)

---

## 🆕 Adicionar Novos MCPs

1. **Instale o MCP** na pasta `mcp-servers/`
2. **Configure em** `config/mcp-servers.json`
3. **Adicione ao Claude Desktop** config
4. **Crie documentação** em `WORKSPACE_SETUP.md`
5. **Reinicie** Claude Desktop

---

**Status:** 3 MCPs instalados e configurados ✅
**Última atualização:** 14/02/2026
