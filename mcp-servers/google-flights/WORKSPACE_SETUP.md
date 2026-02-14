# Google Flights MCP - Configuração no Workspace

> Planejador de viagens profissional usando Google Flights API

## O que é

MCP Server que transforma Claude em um agente de viagens, permitindo:
- ✅ Buscar voos (ida simples e ida-volta)
- ✅ Criar planos de viagem completos
- ✅ Consultar códigos de aeroportos
- ✅ Comparar preços e horários

Usa a API `fast-flights` para dados reais de voos.

## Instalação

### 1. Verificar Python

```bash
python --version  # Deve ser >= 3.10
```

Se não tiver Python 3.10+, baixe em: https://www.python.org/downloads/

### 2. Instalar Dependências

```bash
cd mcp-servers/google-flights

# Instalar pacotes necessários
pip install -r requirements.txt

# Ou manualmente:
pip install mcp fast-flights
```

### 3. Testar o Server

```bash
python flights-mcp-server.py
```

Se rodar sem erros, está pronto!

### 4. Configurar no Claude Desktop

Edite o arquivo de configuração do Claude Desktop:

**Windows:** `%APPDATA%\Claude\claude_desktop_config.json`

Adicione:
```json
{
  "mcpServers": {
    "google-flights": {
      "command": "python",
      "args": ["E:\\Claude\\mcp-servers\\google-flights\\flights-mcp-server.py"],
      "env": {
        "PYTHONPATH": "E:\\Claude\\mcp-servers\\google-flights"
      }
    }
  }
}
```

**Importante:** Use o caminho absoluto completo!

### 5. Reiniciar Claude Desktop

Feche e abra o Claude Desktop novamente.

## Uso

Pergunte ao Claude:

```
"Busque voos de São Paulo (GRU) para Nova York (JFK) em 15 de Maio"
"Crie um plano de viagem para Londres de 10 a 20 de Junho"
"Quais são os aeroportos de Tóquio?"
"Quanto custa voar de Miami para Paris ida e volta em Julho?"
```

## Ferramentas Disponíveis

### Tools
- `search_one_way_flights` - Busca voos de ida simples
- `search_round_trip_flights` - Busca voos ida e volta
- `create_travel_plan` - Gera plano de viagem completo

### Resources
- `airport_codes://{query}` - Informações de códigos de aeroportos

### Prompts
- `flight_search_prompt` - Template para busca de voos
- `travel_plan_prompt` - Template para plano de viagem

## Exemplos de Queries

### Busca Simples
```
Voos de LAX para SFO em 2025-04-15
```

### Viagem Completa
```
Planejar viagem de negócios:
- Origem: LAX (Los Angeles)
- Destino: TPE (Taipei)
- Datas: 01/05/2025 a 08/05/2025
- Orçamento: até $2000
```

### Consulta de Aeroportos
```
Aeroportos em Londres
```

## Troubleshooting

### Erro: "Module not found: mcp"
```bash
pip install mcp fast-flights
```

### Erro: "Python not found"
- Verifique se Python está no PATH do sistema
- No Windows, reinstale Python marcando "Add to PATH"

### Erro no Claude Desktop
- Confirme o caminho absoluto em `claude_desktop_config.json`
- Teste executando: `python E:\Claude\mcp-servers\google-flights\flights-mcp-server.py`
- Verifique se `PYTHONPATH` está correto

### Resultados vazios
- Alguns aeroportos/datas podem não ter voos disponíveis
- Tente aeroportos grandes (GRU, JFK, LAX, LHR)
- Verifique se a data está no futuro

## Limites da API

- API gratuita com limitações
- Nem todos os voos/aeroportos estão disponíveis
- Preços são estimados (sempre confirme antes de comprar!)

## Requisitos

- Python >= 3.10
- Internet estável
- Pacotes: `mcp`, `fast-flights`

## Mais Informações

- [README completo](./README.md)
- [Setup detalhado](./SETUP_INSTRUCTIONS.md)
- [API fast-flights](https://pypi.org/project/fast-flights/)
