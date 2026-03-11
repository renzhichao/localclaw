# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

LocalClaw is a desktop client for OpenClaw that provides one-minute deployment of AI Agents with 50+ pre-built skills. It's built as a **monorepo using Turborepo** with Electron for the desktop client.

## Architecture

### Monorepo Structure

```
localclaw/
├── apps/desktop/          # Electron desktop app (main entry point)
├── packages/
│   ├── gateway/          # OpenClaw Gateway wrapper & process manager
│   ├── skills/           # Skills engine and pre-built skill library
│   ├── models/           # Model provider integrations (GLM, DeepSeek, MiniMax)
│   ├── types/            # Shared TypeScript types
│   └── ui/               # Shared React components (shadcn/ui)
└── services/             # Backend services (API, market, update)
```

### Package Dependencies

```
@localclaw/desktop
├── @localclaw/gateway
│   ├── @localclaw/skills
│   │   ├── @localclaw/models
│   │   │   └── @localclaw/types
│   │   └── @localclaw/types
│   └── @localclaw/types
└── @localclaw/ui
    └── @localclaw/types
```

**Key**: When building, packages are built in dependency order. Use `npm run build -- --filter=@localclaw/package-name` to build a specific package.

### Desktop Client Architecture

The desktop app uses Electron's multi-process architecture:

- **Main Process**: Window management, system tray, auto-updates, native OS integration
- **Renderer Process**: React UI with Zustand state management, TailwindCSS + shadcn/ui styling
- **Gateway Process**: OpenClaw Gateway execution with monitoring and auto-restart

IPC bridge handles communication between processes.

### Data Flow

```
User Input (IM/Web UI)
    ↓
Channel Adapter (Feishu/DingTalk)
    ↓
IPC Bridge
    ↓
Skills Engine
    ↓
Model Provider
    ↓
LLM API
    ↓
Response Processing
    ↓
Channel Response
```

## Common Development Commands

### Development

```bash
# Start all services in development mode
npm run dev

# Start specific package
cd packages/gateway && npm run dev
cd apps/desktop && npm run dev

# Run development setup (first time only)
chmod +x scripts/dev/dev.sh
./scripts/dev/dev.sh
```

### Building

```bash
# Build all packages (Turborepo handles dependency order)
npm run build

# Build specific package
npm run build -- --filter=@localclaw/gateway
npm run build -- --filter=@localclaw/desktop

# Build desktop application for production
./scripts/build/build.sh all           # All platforms
./scripts/build/build.sh all macos     # macOS only
./scripts/build/build.sh all windows   # Windows only
./scripts/build/build.sh all linux     # Linux only
```

### Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm test -- --coverage

# Run specific test suite
npm test -- packages/gateway
npm test -- packages/skills

# Run e2e tests
npm run test:e2e
```

### Linting and Formatting

```bash
# Run linter
npm run lint

# Fix linting issues automatically
npm run lint -- --fix

# Format code with Prettier
npm run format
```

### Clean

```bash
# Clean all build artifacts and node_modules
npm run clean
```

## Technology Stack

- **Build**: Turborepo (monorepo), TypeScript, Vite
- **Desktop**: Electron (main/renderer/gateway processes)
- **Frontend**: React 18, Zustand (state), React Router, TailwindCSS, shadcn/ui
- **Backend**: Node.js 18+, Express (API service)
- **Testing**: Vitest (unit), Playwright (e2e)
- **Code Quality**: ESLint, Prettier, Husky (git hooks)

## TypeScript Configuration

- Path aliases configured: `@localclaw/gateway`, `@localclaw/skills`, `@localclaw/models`, `@localclaw/types`, `@localclaw/ui`
- Strict mode enabled
- ES2020 target with ESNext modules

## Environment Variables

Create `.env.local` in the root directory:

```env
# Development
NODE_ENV=development
APP_PORT=3000
GATEWAY_PORT=3001

# API Keys
GLM_API_KEY=your_key
DEEPSEEK_API_KEY=your_key
MINIMAX_API_KEY=your_key

# Feature Flags
ENABLE_TELEMETRY=false
ENABLE_UPDATES=true
```

## File Naming Conventions

- **Components**: PascalCase (`SkillCard.tsx`, `ModelSelector.tsx`)
- **Hooks**: camelCase with 'use' prefix (`useSkillExecution.ts`)
- **Utils**: camelCase (`formatTokens.ts`, `calculateCost.ts`)
- **Types**: PascalCase for interfaces (`Skill.ts`, `ModelConfig.ts`)
- **Constants**: SCREAMING_SNAKE_CASE (`API_ENDPOINTS.ts`)

## Key Architecture Patterns

### State Management (Zustand)

```typescript
interface SkillStore {
  skills: Map<string, Skill>;
  addSkill: (skill: Skill) => void;
  removeSkill: (id: string) => void;
}
```

### Skill Pattern

Skills are implemented with:
- Specification in `specs/skills/`
- Implementation in `packages/skills/src/skills/`
- Tests in `packages/skills/src/skills/*.test.ts`
- Registration in `packages/skills/src/index.ts`

### Model Provider Pattern

Model providers implement the `ModelProvider` interface:
- `chat()`: Synchronous chat completion
- `chatStream()`: Streaming chat completion
- `supportsStreaming()`: Capability check

## CI/CD

GitHub Actions workflow (`.github/workflows/ci.yml`) runs on push/PR to main/develop:
1. Lint (ESLint)
2. Type check
3. Test (Vitest with coverage via Codecov)
4. Build (Turborepo)
5. Build desktop app (multi-platform matrix)
6. Build Docker image (main branch only)

## Important Notes

- Always run tests before committing: `npm test`
- Use workspace protocol for internal dependencies: `"@localclaw/package": "workspace:*"`
- The Gateway process is managed separately from the main Electron process
- All user data is stored locally by default (platform-specific paths in ARCHITECTURE.md)
- Skill sandboxing enforces resource limits and permission checks
