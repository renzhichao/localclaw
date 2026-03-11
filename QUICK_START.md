# LocalClaw 快速启动指南

## 🚀 快速开始

### 1. 安装依赖

```bash
npm install
```

**提示**: 首次安装需要约 3-5 分钟，会安装约 688 个包。

### 2. 配置环境变量

```bash
cp .env.example .env.local
```

编辑 `.env.local` 并添加至少一个模型提供商的 API 密钥：

```env
# GLM (智谱AI)
GLM_API_KEY=your_glm_api_key_here

# 或使用 DeepSeek
# DEEPSEEK_API_KEY=your_deepseek_api_key_here

# 或使用 MiniMax
# MINIMAX_API_KEY=your_minimax_api_key_here
```

**获取 API 密钥**:
- GLM: https://open.bigmodel.cn
- DeepSeek: https://platform.deepseek.com
- MiniMax: https://www.minimaxi.com

### 3. 构建项目

```bash
npm run build
```

### 4. 启动应用

```bash
npm run dev
```

应用将在 http://localhost:3000 启动。

## 📦 打包桌面应用

### macOS

```bash
cd apps/desktop
npm run package:mac
```

生成的 DMG 文件在 `dist/` 目录。

### Windows

```bash
cd apps/desktop
npm run package:win
```

生成的 EXE 安装程序在 `dist/` 目录。

### Linux

```bash
cd apps/desktop
npm run package:linux
```

生成的 AppImage、deb、rpm 包在 `dist/` 目录。

## 🎯 使用内置技能

应用包含 5 个预置技能：

1. **文本写作助手** - 撰写文章、博客、营销文案
2. **代码助手** - 编写、调试和优化代码
3. **数据分析助手** - 分析数据和生成报告
4. **金融研究助手** - 金融分析和投资决策支持
5. **营销文案助手** - 创建营销文案

## 🔧 开发命令

```bash
# 开发模式
npm run dev

# 构建所有包
npm run build

# 运行测试
npm test

# 代码检查
npm run lint

# 格式化代码
npm run format

# 清理构建产物
npm run clean
```

## 📁 项目结构

```
localclaw/
├── packages/              # 核心包
│   ├── types/           # 类型定义
│   ├── models/          # 模型提供商
│   ├── skills/          # 技能引擎
│   ├── gateway/         # Gateway 管理
│   └── ui/              # UI 组件
├── apps/desktop/         # 桌面应用
│   ├── src/
│   │   ├── main/       # Electron 主进程
│   │   ├── preload/    # Preload 脚本
│   │   └── renderer/   # React UI
│   └── dist/           # 构建输出
└── .env.local          # 环境变量配置
```

## 🐛 故障排除

### 端口被占用

```bash
# 查找占用端口 3000 的进程
lsof -i :3000

# 杀死进程
kill -9 <PID>
```

### 模块未找到

```bash
# 清理并重新安装
npm run clean
rm -rf node_modules
npm install
```

### 构建失败

```bash
# 清除构建缓存
rm -rf .turbo
npm run build
```

## 💡 提示

1. **开始简单**: 先配置一个模型提供商，熟悉后再添加更多
2. **探索技能**: 尝试使用所有 5 个内置技能
3. **查看日志**: 开发模式下按 F12 打开开发者工具查看日志
4. **扩展功能**: 参考 `docs/DEVELOPMENT.md` 了解如何添加新技能

## 📚 更多文档

- [构建指南](./BUILD_INSTRUCTIONS.md)
- [项目总结](./PROJECT_SUMMARY.md)
- [架构文档](./docs/ARCHITECTURE.md)
- [开发指南](./docs/DEVELOPMENT.md)

## 🎉 开始使用

现在您可以开始使用 LocalClaw 了！

```bash
npm run dev
```

在浏览器中打开 http://localhost:3000 开始体验。
