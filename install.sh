#!/bin/bash
# ============================================
# Claude Workspace — Instalador Linux/Mac
# ============================================

set -e

echo ""
echo "======================================"
echo "  Claude Workspace — Instalação       "
echo "======================================"
echo ""

# 1. Node.js
echo "[1/5] Verificando Node.js..."
if ! command -v node &> /dev/null; then
    echo "  ❌ Node.js não encontrado. Instale em https://nodejs.org"
    exit 1
fi
NODE_V=$(node --version)
MAJOR=$(echo $NODE_V | sed 's/v\([0-9]*\)\..*/\1/')
echo "  ✅ Node.js $NODE_V"
if [ "$MAJOR" -lt 18 ]; then
    echo "  ❌ Node.js >= 18 necessário"
    exit 1
fi

# 2. Dependências
echo "[2/5] Instalando dependências..."
npm install --silent
echo "  ✅ Dependências instaladas"

# 3. .env
echo "[3/5] Configurando ambiente..."
if [ ! -f .env ]; then
    cp .env.example .env
    echo "  ✅ .env criado — EDITE COM SUAS API KEYS"
else
    echo "  ✅ .env já existe"
fi

# 4. Ollama
echo "[4/5] Verificando Ollama (opcional)..."
if curl -s --max-time 2 http://localhost:11434/api/tags > /dev/null 2>&1; then
    echo "  ✅ Ollama rodando"
else
    echo "  ⚪ Ollama não detectado (opcional)"
fi

# 5. Claude Code
echo "[5/5] Verificando Claude Code (opcional)..."
if command -v claude &> /dev/null; then
    echo "  ✅ Claude Code encontrado"
else
    echo "  ⚪ Claude Code não detectado"
fi

echo ""
echo "======================================"
echo "  ✅ Instalação concluída!            "
echo "======================================"
echo ""
echo "Próximos passos:"
echo "  1. Edite .env com suas API keys"
echo "  2. node tools/test-llm.js"
echo "  3. node tools/scaffold.js project meu-projeto"
echo ""
