# Configuração do Flight Planner MCP Server

## 📁 Estrutura de Arquivos

Coloque os seguintes arquivos em `E:\MCP\google-flights-mcp-main\`:

```
E:\MCP\google-flights-mcp-main\
├── flights-mcp-server.py          # Servidor MCP corrigido
├── requirements.txt                # Dependências Python
└── README.md                       # Este arquivo
```

## 🔧 Instalação

### 1. Instalar as dependências

Navegue até a pasta e instale as dependências:

```bash
cd E:\MCP\google-flights-mcp-main
pip install -r requirements.txt
```

Ou instale manualmente:

```bash
pip install fastmcp fast-flights aiohttp
```

### 2. Configurar o Claude Desktop

Edite o arquivo de configuração do Claude Desktop:

**Local do arquivo:**
```
%APPDATA%\Claude\claude_desktop_config.json
```

Ou navegue para:
```
C:\Users\vnfio\AppData\Roaming\Claude\claude_desktop_config.json
```

### 3. Adicionar a configuração do servidor

Adicione esta configuração ao arquivo `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "flight-planner": {
      "command": "python",
      "args": [
        "E:\\MCP\\google-flights-mcp-main\\flights-mcp-server.py"
      ],
      "env": {}
    }
  }
}
```

**IMPORTANTE:** Se você já tiver outros servidores MCP configurados, adicione apenas a entrada `"flight-planner"` dentro de `"mcpServers"`.

Exemplo com múltiplos servidores:

```json
{
  "mcpServers": {
    "outro-servidor": {
      "command": "...",
      "args": ["..."]
    },
    "flight-planner": {
      "command": "python",
      "args": [
        "E:\\MCP\\google-flights-mcp-main\\flights-mcp-server.py"
      ],
      "env": {}
    }
  }
}
```

### 4. Reiniciar o Claude Desktop

Após salvar o arquivo de configuração:

1. **Feche completamente** o Claude Desktop
2. **Abra novamente**
3. O servidor será iniciado automaticamente quando você usar as ferramentas

## ✅ Verificação

Para verificar se está funcionando:

1. Abra o Claude Desktop
2. Tente usar comandos como:
   - "Procure voos de GRU para JFK"
   - "Busque aeroportos em São Paulo"

O Claude deve ter acesso às ferramentas:
- `search_flights` - Buscar voos
- `airport_search` - Buscar aeroportos
- `get_travel_dates` - Obter datas de viagem
- `update_airports_database` - Atualizar banco de dados de aeroportos

## 🐛 Solução de Problemas

### Erro: "Python não encontrado"

Se você tiver múltiplas versões do Python, especifique o caminho completo:

```json
{
  "mcpServers": {
    "flight-planner": {
      "command": "C:\\Users\\vnfio\\AppData\\Local\\Python\\Python314\\python.exe",
      "args": [
        "E:\\MCP\\google-flights-mcp-main\\flights-mcp-server.py"
      ]
    }
  }
}
```

### Erro: "Módulo não encontrado"

Certifique-se de que as dependências estão instaladas:

```bash
pip install fastmcp fast-flights aiohttp
```

### Ver logs de erro

Os logs do servidor aparecem no console de debug do Claude Desktop. Para ver:

1. No Claude Desktop, pressione `Ctrl + Shift + I` (ou `Cmd + Shift + I` no Mac)
2. Vá para a aba "Console"
3. Procure por mensagens de erro

## 📝 Notas

- O servidor é iniciado automaticamente quando o Claude Desktop inicia
- Se você fizer alterações no código, reinicie o Claude Desktop
- O banco de dados de aeroportos é armazenado em cache localmente
- A primeira execução pode demorar um pouco para baixar a lista de aeroportos
