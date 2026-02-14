# ============================================
# Claude Workspace — Instalador Windows
# ============================================
# Uso: .\install.ps1
# ============================================

$ErrorActionPreference = "Stop"

Write-Host ""
Write-Host "======================================" -ForegroundColor Cyan
Write-Host "  Claude Workspace — Instalacao       " -ForegroundColor Cyan
Write-Host "======================================" -ForegroundColor Cyan
Write-Host ""

# 1. Verifica Node.js
Write-Host "[1/5] Verificando Node.js..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "  Node.js $nodeVersion encontrado" -ForegroundColor Green
} catch {
    Write-Host "  ERRO: Node.js nao encontrado. Instale em https://nodejs.org" -ForegroundColor Red
    exit 1
}

# Verifica versão mínima
$major = [int]($nodeVersion -replace 'v(\d+)\..*', '$1')
if ($major -lt 18) {
    Write-Host "  ERRO: Node.js >= 18 necessario (encontrado: $nodeVersion)" -ForegroundColor Red
    exit 1
}

# 2. Instala dependências raiz
Write-Host "[2/5] Instalando dependencias raiz..." -ForegroundColor Yellow
npm install --silent
Write-Host "  Dependencias raiz instaladas" -ForegroundColor Green

# 3. Copia .env
Write-Host "[3/5] Configurando ambiente..." -ForegroundColor Yellow
if (-Not (Test-Path ".env")) {
    Copy-Item ".env.example" ".env"
    Write-Host "  .env criado a partir do .env.example" -ForegroundColor Green
    Write-Host "  >>> EDITE .env COM SUAS API KEYS <<<" -ForegroundColor Yellow
} else {
    Write-Host "  .env ja existe, pulando" -ForegroundColor Green
}

# 4. Verifica Ollama (opcional)
Write-Host "[4/5] Verificando Ollama (opcional)..." -ForegroundColor Yellow
try {
    $ollamaTest = Invoke-WebRequest -Uri "http://localhost:11434/api/tags" -TimeoutSec 2 -ErrorAction SilentlyContinue
    Write-Host "  Ollama detectado e rodando" -ForegroundColor Green
} catch {
    Write-Host "  Ollama nao detectado (opcional - instale em https://ollama.ai)" -ForegroundColor DarkGray
}

# 5. Verifica Claude Code (opcional)
Write-Host "[5/5] Verificando Claude Code (opcional)..." -ForegroundColor Yellow
try {
    $claudeVersion = claude --version 2>&1
    Write-Host "  Claude Code encontrado" -ForegroundColor Green
} catch {
    Write-Host "  Claude Code nao detectado (instale via npm i -g @anthropic-ai/claude-code)" -ForegroundColor DarkGray
}

# Done
Write-Host ""
Write-Host "======================================" -ForegroundColor Green
Write-Host "  Instalacao concluida!               " -ForegroundColor Green
Write-Host "======================================" -ForegroundColor Green
Write-Host ""
Write-Host "Proximos passos:" -ForegroundColor Cyan
Write-Host "  1. Edite .env com suas API keys" -ForegroundColor White
Write-Host "  2. node tools/test-llm.js (testar conexoes)" -ForegroundColor White
Write-Host "  3. node tools/scaffold.js project meu-projeto" -ForegroundColor White
Write-Host ""
