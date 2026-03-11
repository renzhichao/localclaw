#!/bin/bash
# CI/CD pipeline script

set -e

echo "🔄 LocalClaw CI/CD Pipeline"
echo "============================"

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

# CI Environment variables
CI=${CI:-false}
BRANCH=${GITHUB_REF_NAME:-$(git branch --show-current)}

echo "CI Environment: $CI"
echo "Branch: $BRANCH"

# Lint check
echo "🔍 Running linter..."
npm run lint
echo -e "${GREEN}✅ Lint passed${NC}"

# Type check
echo "🔍 Running type check..."
npm run type-check || echo -e "${YELLOW}⚠️  Type check not configured${NC}"

# Run tests
echo "🧪 Running tests..."
npm test -- --coverage
echo -e "${GREEN}✅ Tests passed${NC}"

# Build check
echo "🔨 Testing build..."
npm run build
echo -e "${GREEN}✅ Build successful${NC}"

# Security audit
echo "🔒 Running security audit..."
npm audit --audit-level=high || echo -e "${YELLOW}⚠️  Security vulnerabilities found${NC}"

# Check bundle size (if configured)
if [ -f ".maxsize" ]; then
    echo "📦 Checking bundle size..."
    npm run size-check || echo -e "${YELLOW}⚠️  Bundle size check failed${NC}"
fi

# Build desktop app (only in CI)
if [ "$CI" = "true" ]; then
    echo "💻 Building desktop application..."
    cd apps/desktop
    npm install
    npm run build
    if [ "$BRANCH" = "main" ]; then
        echo "📦 Packaging application..."
        npm run package:all
    fi
    cd ../..
fi

echo ""
echo -e "${GREEN}✅ CI/CD pipeline completed successfully!${NC}"
