# Playwright MCP - Configuração no Workspace

> Automação de navegadores com Playwright via MCP (Microsoft Official)

## O que é

MCP Server oficial da Microsoft que permite ao Claude:
- ✅ Automatizar navegadores (Chrome, Firefox, Safari, Edge)
- ✅ Navegar páginas web
- ✅ Preencher formulários
- ✅ Extrair dados (web scraping)
- ✅ Fazer screenshots
- ✅ Testar aplicações web

Usa **snapshots de acessibilidade** (não precisa de screenshots) para interações rápidas e precisas.

## Instalação

### 1. Instalar o Playwright MCP

```bash
# Instalação global (já foi feita)
npm install -g @playwright/mcp

# Ou via npx (não precisa instalar)
npx @playwright/mcp@latest
```

### 2. Testar

```bash
# Testa se está funcionando
npx @playwright/mcp@latest --help
```

### 3. Configurar no Claude Desktop

Edite o arquivo de configuração do Claude Desktop:

**Windows:** `%APPDATA%\Claude\claude_desktop_config.json`

Adicione:
```json
{
  "mcpServers": {
    "playwright": {
      "command": "npx",
      "args": ["@playwright/mcp@latest"]
    }
  }
}
```

**Configuração avançada (opcional):**
```json
{
  "mcpServers": {
    "playwright": {
      "command": "npx",
      "args": [
        "@playwright/mcp@latest",
        "--browser", "chromium",
        "--headless",
        "--viewport-size", "1280x720"
      ]
    }
  }
}
```

### 4. Reiniciar Claude Desktop

Feche e abra o Claude Desktop novamente.

## Uso

Pergunte ao Claude:

```
"Acesse google.com e busque por 'Claude AI'"
"Preencha o formulário em example.com/contact"
"Extraia todos os links da página wikipedia.org/wiki/Python"
"Tire um screenshot de github.com"
"Teste se o botão de login funciona em meusite.com"
```

## Opções de Configuração

### Navegadores Disponíveis
```bash
--browser chromium  # Padrão
--browser firefox
--browser webkit    # Safari
--browser msedge    # Edge
```

### Modo de Exibição
```bash
--headless          # Sem interface gráfica (mais rápido)
--headed            # Com interface visível
```

### Viewport (Resolução)
```bash
--viewport-size 1920x1080    # Desktop grande
--viewport-size 1280x720     # Desktop médio
--viewport-size 375x667      # iPhone
--viewport-size 414x896      # iPhone Plus
```

### Outras Opções
```bash
--proxy http://proxy:8080    # Usar proxy
--timeout 30000              # Timeout em ms (padrão: 30s)
--user-data-dir ./profile    # Perfil persistente
--disable-animations         # Desabilita animações
```

## Casos de Uso

### 1. Web Scraping
```
Extraia:
- Título da página
- Todos os h2
- Links para artigos
Da página: https://news.ycombinator.com
```

### 2. Automação de Formulários
```
Preencha o formulário em https://exemplo.com/cadastro:
- Nome: João Silva
- Email: joao@example.com
- Mensagem: Teste de automação
E envie
```

### 3. Testes E2E
```
Teste o fluxo de login em meusite.com:
1. Acesse a página de login
2. Preencha usuário: test@test.com
3. Preencha senha: 123456
4. Clique em Entrar
5. Verifique se aparece "Bem-vindo"
```

### 4. Monitoramento
```
Verifique se o site example.com está online e retorna status 200
```

### 5. Screenshots
```
Tire um screenshot em alta resolução de:
- https://github.com/microsoft/playwright
- Modo desktop (1920x1080)
- Salve como playwright-github.png
```

## Ferramentas Disponíveis

O Playwright MCP expõe ferramentas para:
- **Navegação**: goto, back, forward, reload
- **Interação**: click, fill, select, hover
- **Extração**: getText, getAttribute, querySelector
- **Captura**: screenshot, pdf
- **Validação**: waitForSelector, expect

(A lista exata depende da versão do MCP)

## Troubleshooting

### Erro: "Playwright not found"
```bash
npm install -g @playwright/mcp
# ou
npx @playwright/mcp@latest
```

### Navegador não abre (headless)
Adicione `--headed` nos args:
```json
"args": ["@playwright/mcp@latest", "--headed"]
```

### Timeout em páginas lentas
Aumente o timeout:
```json
"args": ["@playwright/mcp@latest", "--timeout", "60000"]
```

### Erro de permissão
No Windows, execute como administrador ou ajuste permissões da pasta.

### Páginas com CAPTCHA
- Use `--headed` para resolver manualmente
- Ou configure proxies/user-agents específicos

## Performance

### Modo Headless (Padrão)
- ✅ Mais rápido (~2-3x)
- ✅ Menos uso de recursos
- ✅ Ideal para automação em produção

### Modo Headed
- ✅ Visualização do que está acontecendo
- ✅ Debug mais fácil
- ✅ Resolver CAPTCHAs manualmente

## Segurança

⚠️ **Cuidados:**
- Não execute scripts maliciosos
- Valide URLs antes de acessar
- Não insira credenciais reais em testes públicos
- Use perfis/cookies isolados

## Requisitos

- Node.js >= 18
- npm ou npx
- Espaço em disco (~300MB para navegadores)
- Internet estável

## Comparação com Alternativas

| Feature | Microsoft Playwright | Execute Automation |
|---------|---------------------|-------------------|
| Stars | 27.1k | 5.2k |
| Oficial | ✅ Microsoft | ❌ Comunidade |
| Abordagem | Accessibility tree | Screenshots + device emulation |
| Velocidade | Muito rápida | Média |
| Device Emulation | Básico | 143 dispositivos |
| Scraping | ✅ Excelente | ✅ Bom |

**Recomendação**: Use Microsoft (este) para performance e confiabilidade.

## Mais Informações

- [Repositório Oficial](https://github.com/microsoft/playwright-mcp)
- [Playwright Docs](https://playwright.dev/)
- [MCP Protocol](https://modelcontextprotocol.io/)

## Exemplos Avançados

### Esperar elemento carregar
```
Acesse amazon.com, aguarde o campo de busca aparecer,
então busque por "laptop"
```

### Loop em lista
```
Na página https://quotes.toscrape.com,
extraia todas as citações (texto + autor) da primeira página
```

### Login persistente
```
Configure um perfil persistente e faça login no GitHub,
depois liste meus repositórios
```
