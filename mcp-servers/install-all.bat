@echo off
REM Instalação rápida de todos os MCPs
REM Windows Script

echo ====================================
echo  Claude Workspace - MCP Installer
echo ====================================
echo.

REM Get workspace root
set WORKSPACE_ROOT=%~dp0..
cd /d "%WORKSPACE_ROOT%"

echo [1/4] Instalando WhatsApp MCP...
cd mcp-servers\whatsapp
call npm install
if %ERRORLEVEL% NEQ 0 (
    echo ERRO: Falha ao instalar WhatsApp MCP
    pause
    exit /b 1
)
echo WhatsApp MCP instalado!
echo.

echo [2/4] Instalando Google Flights MCP...
cd ..\google-flights
pip install -r requirements.txt
if %ERRORLEVEL% NEQ 0 (
    echo ERRO: Falha ao instalar Google Flights MCP
    echo Verifique se Python 3.10+ está instalado
    pause
    exit /b 1
)
echo Google Flights MCP instalado!
echo.

echo [3/4] Verificando Playwright MCP...
npx @playwright/mcp@latest --help >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo Instalando Playwright MCP globalmente...
    npm install -g @playwright/mcp
)
echo Playwright MCP OK!
echo.

echo [4/4] Criando exemplo de configuração...
cd ..\..
set CONFIG_FILE=mcp-servers\claude-desktop-config-example.json

(
echo {
echo   "mcpServers": {
echo     "whatsapp": {
echo       "command": "node",
echo       "args": ["%WORKSPACE_ROOT:\=\\%\\mcp-servers\\whatsapp\\src\\main.ts"]
echo     },
echo     "google-flights": {
echo       "command": "python",
echo       "args": ["%WORKSPACE_ROOT:\=\\%\\mcp-servers\\google-flights\\flights-mcp-server.py"],
echo       "env": {
echo         "PYTHONPATH": "%WORKSPACE_ROOT:\=\\%\\mcp-servers\\google-flights"
echo       }
echo     },
echo     "playwright": {
echo       "command": "npx",
echo       "args": ["@playwright/mcp@latest"]
echo     }
echo   }
echo }
) > "%CONFIG_FILE%"

echo Arquivo de configuração criado: %CONFIG_FILE%
echo.

echo ====================================
echo  Instalação Concluída!
echo ====================================
echo.
echo Próximos passos:
echo.
echo 1. Autenticar WhatsApp (primeira vez):
echo    cd mcp-servers\whatsapp
echo    node src\main.ts
echo.
echo 2. Configurar Claude Desktop:
echo    - Copie o conteúdo de: %CONFIG_FILE%
echo    - Cole em: %%APPDATA%%\Claude\claude_desktop_config.json
echo.
echo 3. Reiniciar Claude Desktop
echo.
echo Veja documentação completa em: mcp-servers\README.md
echo.
pause
