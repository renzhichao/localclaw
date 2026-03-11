# LocalClaw 构建指南

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置环境变量

```bash
cp .env.example .env.local
```

编辑 `.env.local` 并添加您的 API 密钥。

### 3. 构建所有包

```bash
npm run build
```

### 4. 开发模式运行

```bash
npm run dev
```

## 生产构建

### 构建桌面应用

```bash
# 为当前平台构建
npm run build -- --filter=@localclaw/desktop
cd apps/desktop
npm run package

# 或使用构建脚本
./scripts/build/build.sh all

# 为特定平台构建
./scripts/build/build.sh all macos    # macOS
./scripts/build/build.sh all windows  # Windows
./scripts/build/build.sh all linux    # Linux
```

### 构建输出

安装程序将在以下位置生成：
- macOS: `apps/desktop/dist/mac/`
- Windows: `apps/desktop/dist/win32/`
- Linux: `apps/desktop/dist/linux/`

## 项目结构

```
localclaw/
├── packages/
│   ├── types/      → 基础类型定义
│   ├── models/     → 模型提供商集成 (GLM, DeepSeek, MiniMax)
│   ├── skills/     → 技能引擎和内置技能
│   ├── gateway/    → OpenClaw Gateway 管理器
│   └── ui/         → 共享 React UI 组件
└── apps/
    └── desktop/    → Electron 桌面应用
```

## 内置技能

1. **文本写作助手** - 撰写各类文本内容
2. **代码助手** - 编写、调试和优化代码
3. **数据分析助手** - 分析数据和生成报告
4. **金融研究助手** - 金融分析和投资决策支持
5. **营销文案助手** - 创建营销文案

## 技术栈

- **框架**: React 18 + TypeScript
- **桌面**: Electron
- **状态**: Zustand
- **样式**: TailwindCSS
- **构建**: Vite + Turborepo
- **模型集成**: GLM, DeepSeek, MiniMax

## 开发命令

```bash
# 开发模式
npm run dev

# 构建
npm run build

# 测试
npm test

# Lint
npm run lint

# 格式化
npm run format

# 清理
npm run clean
```

## 故障排除

### 端口被占用

```bash
# 查找占用端口的进程
lsof -i :3001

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

## 贡献

欢迎贡献！请查看 [CONTRIBUTING.md](./CONTRIBUTING.md) 了解详情。
