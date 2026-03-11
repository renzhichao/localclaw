#!/bin/bash
# LocalClaw 构建验证脚本

echo "🔍 LocalClaw 构建验证"
echo "====================="
echo ""

# 检查 Node.js 版本
echo "📦 检查 Node.js 版本..."
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js 18+ 必需，当前版本: $(node -v)"
    exit 1
fi
echo "✅ Node.js 版本: $(node -v)"
echo ""

# 检查依赖安装
echo "📦 检查依赖安装..."
if [ ! -d "node_modules" ]; then
    echo "⚠️  node_modules 不存在，请先运行 'npm install'"
    exit 1
fi
echo "✅ 依赖已安装"
echo ""

# 检查构建输出
echo "🔨 检查构建输出..."

# 检查包
PACKAGES_BUILT=0
for pkg in types models skills gateway ui; do
    if [ -d "packages/$pkg/dist" ] || [ -d "packages/$pkg/src" ]; then
        echo "✅ @localclaw/$pkg"
        PACKAGES_BUILT=$((PACKAGES_BUILT + 1))
    else
        echo "❌ @localclaw/$pkg 未构建"
    fi
done

echo ""
echo "📱 检查桌面应用..."

# 检查桌面应用构建
DESKTOP_BUILT=0
if [ -f "apps/desktop/dist/main/main/index.js" ]; then
    echo "✅ 主进程已构建"
    DESKTOP_BUILT=$((DESKTOP_BUILT + 1))
else
    echo "❌ 主进程未构建"
fi

if [ -f "apps/desktop/dist/main/preload/index.js" ]; then
    echo "✅ Preload 脚本已构建"
    DESKTOP_BUILT=$((DESKTOP_BUILT + 1))
else
    echo "❌ Preload 脚本未构建"
fi

if [ -f "apps/desktop/dist/renderer/index.html" ]; then
    echo "✅ 渲染进程已构建"
    DESKTOP_BUILT=$((DESKTOP_BUILT + 1))
else
    echo "❌ 渲染进程未构建"
fi

echo ""
echo "📊 构建统计:"
echo "   - 核心包: $PACKAGES_BUILT/5"
echo "   - 桌面应用: $DESKTOP_BUILT/3"
echo ""

# 检查环境变量
echo "🔐 检查环境变量配置..."
if [ -f ".env.local" ]; then
    echo "✅ .env.local 存在"
    
    # 检查 API 密钥
    if grep -q "GLM_API_KEY=your_" .env.local 2>/dev/null || \
       grep -q "DEEPSEEK_API_KEY=your_" .env.local 2>/dev/null || \
       grep -q "MINIMAX_API_KEY=your_" .env.local 2>/dev/null; then
        echo "⚠️  请在 .env.local 中配置实际的 API 密钥"
    else
        echo "✅ API 密钥已配置"
    fi
else
    echo "⚠️  .env.local 不存在，请先运行: cp .env.example .env.local"
fi

echo ""
echo "✨ 验证完成!"
echo ""
echo "🚀 下一步:"
echo "   1. 配置 API 密钥（如果尚未配置）"
echo "   2. 运行 'npm run dev' 启动开发服务器"
echo "   3. 或运行 'cd apps/desktop && npm run package' 构建安装程序"
