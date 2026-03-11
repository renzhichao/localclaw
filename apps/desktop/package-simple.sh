#!/bin/bash
# LocalClaw 简化打包脚本

set -e

echo "🚀 LocalClaw 简化打包流程"
echo "================================"

# 颜色定义
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

# 清理之前的构建
echo "🧹 清理之前的构建..."
rm -rf release/
rm -rf build/LocalClaw-*

# 复制dist到build目录以便打包
echo "📦 准备打包文件..."
mkdir -p build/LocalClaw

# 复制所有必要的文件
cp -R dist build/LocalClaw/

# 复制package.json并修改main入口
cp package.json build/LocalClaw/

# 修改package.json中的main字段指向正确的入口点
cd build/LocalClaw
if [ -f "package.json" ]; then
  sed -i '' 's/"main": "[^"]*"/"main": "dist\/main\/main\/index.js"/' package.json
fi
cd ../..

echo -e "${GREEN}✅ 打包文件准备完成${NC}"
echo ""
echo "📦 开始使用 electron-packager 打包..."

# 使用 electron-packager 打包
npx electron-packager build/LocalClaw \
  --platform=darwin \
  --arch=arm64 \
  --out=release/ \
  --overwrite \
  --asar

echo ""
echo -e "${GREEN}✅ 打包完成！${NC}"
echo ""
echo "📂 安装程序位置: release/"
echo ""
echo "🔍 检查打包结果..."
ls -la release/ | grep -E "LocalClaw|\.dmg" || echo "⚠️  未找到 .app 文件"
echo ""
echo "🎯 下一步:"
echo "   1. 在 release/ 目录中找到 LocalClaw-darwin-arm64/"
echo "   2. 右键点击并选择'打开'"
echo "   3. 或者将 .app 拖到应用程序文件夹"
