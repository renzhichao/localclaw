#!/bin/bash
# Development environment setup script

set -e

echo "🚀 LocalClaw Development Environment Setup"
echo "=========================================="

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check Node.js version
echo "📦 Checking Node.js version..."
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo -e "${RED}❌ Node.js 18+ is required${NC}"
    exit 1
fi
echo -e "${GREEN}✅ Node.js version: $(node -v)${NC}"

# Check npm version
echo "📦 Checking npm version..."
NPM_VERSION=$(npm -v | cut -d'.' -f1)
if [ "$NPM_VERSION" -lt 9 ]; then
    echo -e "${RED}❌ npm 9+ is required${NC}"
    exit 1
fi
echo -e "${GREEN}✅ npm version: $(npm -v)${NC}"

# Install dependencies
echo "📥 Installing dependencies..."
npm install
echo -e "${GREEN}✅ Dependencies installed${NC}"

# Setup git hooks
echo "🪝 Setting up git hooks..."
if [ -f "node_modules/.bin/husky" ]; then
    npx husky install
    echo -e "${GREEN}✅ Git hooks installed${NC}"
else
    echo -e "${YELLOW}⚠️  Husky not found, skipping git hooks${NC}"
fi

# Build packages
echo "🔨 Building packages..."
npm run build -- --filter=@localclaw/*
echo -e "${GREEN}✅ Packages built${NC}"

# Create .env.local if not exists
if [ ! -f ".env.local" ]; then
    echo "📝 Creating .env.local..."
    cat > .env.local << EOF
# Development environment variables
NODE_ENV=development

# API Keys (get from providers)
GLM_API_KEY=your_glm_api_key_here
DEEPSEEK_API_KEY=your_deepseek_api_key_here
MINIMAX_API_KEY=your_minimax_api_key_here

# App Configuration
APP_PORT=3000
GATEWAY_PORT=3001

# Feature Flags
ENABLE_TELEMETRY=false
ENABLE_UPDATES=true
EOF
    echo -e "${YELLOW}⚠️  Created .env.local, please update API keys${NC}"
fi

echo ""
echo -e "${GREEN}🎉 Development environment setup complete!${NC}"
echo ""
echo "Next steps:"
echo "  1. Update API keys in .env.local"
echo "  2. Run 'npm run dev' to start development servers"
echo "  3. Visit http://localhost:3000 to see the app"
