# LocalClaw

> OpenClaw Desktop Client - AI Agent 平台桌面客户端

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node Version](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen)](https://nodejs.org)

## 🎯 项目概述

LocalClaw 是 OpenClaw 的桌面客户端，提供**快速部署**的 AI Agent 平台，内置 **5+ 种预置技能**。让非技术用户也能快速体验 AI Agent 的强大功能。

### 核心特性

- ⏱️ **快速构建** - 基于 Turborepo 的 monorepo 架构，一键构建
- 🎯 **内置技能** - 包含文本写作、代码助手、数据分析、金融研究、营销文案等技能
- 🔄 **灵活的模型切换** - 支持 GLM、DeepSeek、MiniMax 等多种模型
- 🔒 **本地数据控制** - 所有数据存储在本地或私有云
- 🖥️ **跨平台支持** - 支持 macOS、Windows、Linux

## 🚀 快速开始

### 前置要求

- Node.js 18+
- npm 9+
- Git

### 安装与运行

```bash
# 克隆仓库
git clone https://github.com/localclaw/localclaw.git
cd localclaw

# 安装依赖
npm install

# 配置环境变量
cp .env.example .env.local
# 编辑 .env.local 添加您的 API 密钥

# 构建项目
npm run build

# 启动开发服务器
npm run dev
```

应用将在 http://localhost:3000 启动。

## 📦 打包桌面应用

## 📁 Project Structure

```
localclaw/
├── apps/                    # Applications
│   └── desktop/             # Desktop client (Electron/Tauri)
├── packages/                # Shared packages
│   ├── gateway/             # OpenClaw Gateway wrapper
│   ├── skills/              # Skills engine and library
│   ├── models/              # Model providers integration
│   ├── types/               # Shared TypeScript types
│   └── ui/                  # Shared UI components
├── services/                # Backend services
│   ├── api/                 # REST API service
│   ├── market/              # Skills market service
│   └── update/              # Auto-update service
├── specs/                   # Specification templates
│   ├── api/                 # API specifications
│   ├── skills/              # Skill specifications
│   └── models/              # Model specifications
├── scripts/                 # DevOps scripts
│   ├── dev/                 # Development setup
│   ├── build/               # Build scripts
│   ├── deploy/              # Deployment scripts
│   └── ci/                  # CI/CD pipelines
├── infra/                   # Infrastructure
│   ├── docker/              # Docker configurations
│   ├── k8s/                 # Kubernetes manifests
│   └── terraform/           # Terraform configurations
├── tests/                   # Test suites
│   ├── e2e/                 # End-to-end tests
│   └── unit/                # Unit tests
├── docs/                    # Documentation
├── examples/                # Example skills and integrations
└── tools/                   # Development tools
    ├── eslint/              # ESLint configurations
    ├── prettier/            # Prettier configurations
    └── tsconfig/            # TypeScript configurations
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm 9+
- Git

### Development Setup

```bash
# Clone the repository
git clone https://github.com/localclaw/localclaw.git
cd localclaw

# Run the development setup script
chmod +x scripts/dev/dev.sh
./scripts/dev/dev.sh

# Start development servers
npm run dev
```

### Building for Production

```bash
# Build all packages
npm run build

# Build desktop application
./scripts/build/build.sh all

# Build for specific platform
./scripts/build/build.sh all macos    # macOS
./scripts/build/build.sh all windows  # Windows
./scripts/build/build.sh all linux    # Linux
```

## 📦 Packages

### @localclaw/gateway

OpenClaw Gateway wrapper and process manager.

```bash
cd packages/gateway
npm run dev
```

### @localclaw/skills

Skills engine and pre-built skill library.

```bash
cd packages/skills
npm run dev
```

### @localclaw/models

Model provider integrations (GLM, DeepSeek, MiniMax, etc.).

```bash
cd packages/models
npm run dev
```

### @localclaw/types

Shared TypeScript type definitions.

### @localclaw/ui

Shared UI components (React).

## 🔧 Configuration

Create a `.env.local` file in the root directory:

```env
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
```

## 🧪 Testing

```bash
# Run all tests
npm test

# Run tests with coverage
npm run test:coverage

# Run e2e tests
npm run test:e2e

# Run specific test suite
npm test -- packages/gateway
```

## 📚 Documentation

- [Architecture Overview](./docs/ARCHITECTURE.md)
- [Development Guide](./docs/DEVELOPMENT.md)
- [Skill Development Guide](./docs/SKILL_DEVELOPMENT.md)
- [Model Integration Guide](./docs/MODEL_INTEGRATION.md)
- [API Reference](./docs/API_REFERENCE.md)
- [Deployment Guide](./docs/DEPLOYMENT.md)

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](./CONTRIBUTING.md) for details.

### Development Workflow

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Run tests (`npm test`)
5. Commit your changes (`git commit -m 'Add amazing feature'`)
6. Push to the branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [OpenClaw](https://github.com/openclaw/openclaw) - The open-source AI Agent platform
- [Electron](https://www.electronjs.org/) - Cross-platform desktop framework
- [React](https://react.dev/) - UI library
- [TypeScript](https://www.typescriptlang.org/) - Type-safe JavaScript

## 📧 Contact

- Website: https://localclaw.com
- Twitter: [@localclaw](https://twitter.com/localclaw)
- GitHub: https://github.com/localclaw/localclaw
- Email: support@localclaw.com

---

Made with ❤️ by the LocalClaw team
