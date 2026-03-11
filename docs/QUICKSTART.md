# LocalClaw Quick Start Guide

Get up and running with LocalClaw in 5 minutes.

## Prerequisites

Before you begin, ensure you have:

- **Node.js** 18.0.0 or higher ([Download](https://nodejs.org))
- **npm** 9.0.0 or higher
- **Git** ([Download](https://git-scm.com))
- **API Keys** from at least one model provider:
  - [GLM (智谱)](https://open.bigmodel.cn)
  - [DeepSeek](https://platform.deepseek.com)
  - [MiniMax](https://www.minimaxi.com)

## Installation

### 1. Clone the Repository

```bash
git clone https://github.com/localclaw/localclaw.git
cd localclaw
```

### 2. Run Setup Script

```bash
chmod +x scripts/dev/dev.sh
./scripts/dev/dev.sh
```

This will:
- ✅ Check Node.js and npm versions
- ✅ Install all dependencies
- ✅ Build all packages
- ✅ Create `.env.local` configuration file

### 3. Configure API Keys

Edit `.env.local` and add your API keys:

```env
# Model API Keys
GLM_API_KEY=your_actual_glm_api_key_here
DEEPSEEK_API_KEY=your_actual_deepseek_api_key_here
MINIMAX_API_KEY=your_actual_minimax_api_key_here

# App Configuration
APP_PORT=3000
GATEWAY_PORT=3001

# Feature Flags
ENABLE_TELEMETRY=false
ENABLE_UPDATES=true
```

### 4. Start Development Server

```bash
npm run dev
```

This starts:
- **Desktop App**: http://localhost:3000
- **Gateway Service**: http://localhost:3001

## Building the Desktop App

### Development Build

```bash
cd apps/desktop
npm run dev
```

### Production Build

```bash
# Build for current platform
./scripts/build/build.sh

# Build for all platforms
./scripts/build/build.sh all macos
./scripts/build/build.sh all windows
./scripts/build/build.sh all linux
```

Installers will be in `apps/desktop/dist/`:
- **macOS**: `.dmg` file
- **Windows**: `.exe` installer
- **Linux**: `.AppImage`, `.deb`, `.rpm`

## Running Tests

```bash
# Run all tests
npm test

# Run with coverage
npm run test:coverage

# Run specific test suite
npm test -- packages/skills
```

## Development Workflow

### 1. Make Changes

Edit files in the `apps/` or `packages/` directories.

### 2. Watch for Changes

```bash
# Watch mode for development
npm run dev

# Build and watch specific package
cd packages/skills
npm run dev  # Starts tsc in watch mode
```

### 3. Run Linter

```bash
npm run lint
```

### 4. Format Code

```bash
npm run format
```

## Project Structure

```
localclaw/
├── apps/desktop/           # Desktop app (Electron)
├── packages/
│   ├── gateway/           # OpenClaw Gateway wrapper
│   ├── skills/            # Skills engine + library
│   ├── models/            # Model integrations
│   ├── types/             # Shared types
│   └── ui/                # UI components
├── scripts/               # DevOps scripts
└── docs/                  # Documentation
```

## Next Steps

### Explore Skills

```bash
# List available skills
ls packages/skills/src/skills/

# Example: Content creation skills
ls packages/skills/src/skills/content-creation/
```

### Add a New Skill

1. Create skill specification:
```bash
cp specs/skills/skill-spec-template.md specs/skills/my-skill.md
```

2. Implement skill:
```bash
# Create in packages/skills/src/skills/
touch packages/skills/src/skills/my-skill.ts
```

3. See [Skill Development Guide](./SKILL_DEVELOPMENT.md)

### Add a New Model Provider

1. Create model specification:
```bash
cp specs/models/model-spec-template.md specs/models/my-model.md
```

2. Implement provider:
```bash
# Create in packages/models/src/providers/
touch packages/models/src/providers/my-model.ts
```

3. See [Model Integration Guide](./MODEL_INTEGRATION.md)

## Common Issues

### Port Already in Use

```bash
# Find process on port 3001
lsof -i :3001

# Kill process
kill -9 <PID>
```

### Module Not Found

```bash
# Clean and reinstall
npm run clean
rm -rf node_modules
npm install
```

### Build Errors

```bash
# Clear build cache
rm -rf .turbo
npm run build
```

## Getting Help

- 📖 [Documentation](./)
- 💻 [GitHub Issues](https://github.com/localclaw/localclaw/issues)
- 💬 [Discord Community](https://discord.gg/localclaw)
- 📧 [Email Support](mailto:support@localclaw.com)

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NODE_ENV` | Environment | `development` |
| `APP_PORT` | Desktop app port | `3000` |
| `GATEWAY_PORT` | Gateway service port | `3001` |
| `GLM_API_KEY` | GLM API key | Required |
| `DEEPSEEK_API_KEY` | DeepSeek API key | Optional |
| `MINIMAX_API_KEY` | MiniMax API key | Optional |
| `ENABLE_TELEMETRY` | Enable telemetry | `false` |
| `ENABLE_UPDATES` | Enable auto-updates | `true` |

## Keyboard Shortcuts (Desktop App)

| Shortcut | Action |
|----------|--------|
| `Cmd/Ctrl + N` | New chat |
| `Cmd/Ctrl + ,` | Open settings |
| `Cmd/Ctrl + K` | Skill search |
| `Cmd/Ctrl + Shift + D` | Toggle dev tools |

## Tips

1. **Start Small**: Begin with one model provider and add more later
2. **Explore Skills**: Try the 50+ pre-built skills before creating your own
3. **Use Templates**: Always start from spec templates
4. **Read Logs**: Check `logs/app.log` for debugging
5. **Join Community**: Get help from other developers

---

Happy building! 🚀

Last updated: 2026-03-11
