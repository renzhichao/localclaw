# LocalClaw Architecture

## System Overview

LocalClaw is a desktop application that wraps OpenClaw Gateway and provides a user-friendly interface for managing AI Agents, skills, and model providers.

```
┌─────────────────────────────────────────────────────────────┐
│                    Desktop Client Layer                     │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │    Main      │  │   Renderer   │  │   Gateway    │     │
│  │   Process    │  │   Process    │  │   Process    │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
├─────────────────────────────────────────────────────────────┤
│                    Application Logic Layer                  │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │   Skills     │  │   Models     │  │   Channels   │     │
│  │   Engine     │  │  Providers   │  │  Integration │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
├─────────────────────────────────────────────────────────────┤
│                    OpenClaw Gateway Layer                   │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              OpenClaw Gateway                        │   │
│  │  - Message Routing  - Agent Scheduling  - Tools      │   │
│  └─────────────────────────────────────────────────────┘   │
├─────────────────────────────────────────────────────────────┤
│                      External Services                      │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
│  │   GLM    │  │ DeepSeek │  │ MiniMax  │  │  Others  │  │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘  │
└─────────────────────────────────────────────────────────────┘
```

## Component Architecture

### Desktop Client

Built with **Electron** (cross-platform) or **Tauri** (lightweight alternative).

#### Main Process

- Window management
- System tray integration
- Auto-updates
- Process lifecycle management
- Native OS integration

#### Renderer Process

- React-based UI
- State management (Zustand/Redux)
- Styling (TailwindCSS/shadcn/ui)
- Communication with Main process via IPC

#### Gateway Process

- OpenClaw Gateway execution
- Process monitoring
- Health checks
- Automatic restart on failure

### Core Packages

#### @localclaw/gateway

```typescript
interface GatewayManager {
  // Process management
  start(): Promise<void>;
  stop(): Promise<void>;
  restart(): Promise<void>;
  getStatus(): GatewayStatus;

  // Configuration
  configure(config: GatewayConfig): void;
  getConfig(): GatewayConfig;

  // Communication
  send(message: GatewayMessage): Promise<GatewayResponse>;
  on(event: string, handler: Function): void;
}
```

#### @localclaw/skills

```typescript
interface SkillsEngine {
  // Skill management
  loadSkill(skillId: string): Promise<Skill>;
  unloadSkill(skillId: string): Promise<void>;
  listSkills(): Skill[];
  enableSkill(skillId: string): void;
  disableSkill(skillId: string): void;

  // Skill execution
  executeSkill(skillId: string, input: SkillInput): Promise<SkillOutput>;

  // Skill discovery
  discoverSkills(): Promise<SkillMetadata[]>;
  installSkill(skillPackage: SkillPackage): Promise<void>;
}
```

#### @localclaw/models

```typescript
interface ModelsManager {
  // Model management
  addModel(config: ModelConfig): void;
  removeModel(modelId: string): void;
  listModels(): ModelInfo[];
  switchModel(modelId: string): void;

  // Model execution
  execute(request: ModelRequest): Promise<ModelResponse>;
  executeStream(request: ModelRequest): AsyncIterator<ModelResponse>;

  // Model comparison
  compareModels(modelA: string, modelB: string): ComparisonResult;

  // Cost tracking
  getUsageStats(modelId: string): UsageStats;
}
```

#### @localclaw/types

Shared TypeScript type definitions used across all packages.

#### @localclaw/ui

Reusable React components:

- SkillLibrary
- ModelSelector
- ChatInterface
- SettingsPanel
- ChannelConfig

### Backend Services (Optional)

#### API Service

RESTful API for:
- Skill marketplace
- User authentication
- Usage analytics
- Remote configuration

#### Update Service

Auto-update mechanism:
- Version checking
- Download management
- Installation
- Rollback support

## Data Flow

### User Request Flow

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
    ↓
User Output
```

### Skill Execution Flow

```
User triggers skill
    ↓
Skills Engine loads skill
    ↓
Validate input parameters
    ↓
Load required tools
    ↓
Construct prompt from template
    ↓
Call Model Provider
    ↓
Process model response
    ↓
Execute post-processing
    ↓
Return formatted result
```

### Model Switching Flow

```
User selects model
    ↓
Models Manager validates configuration
    ↓
Test API connection
    ↓
Update active model
    ↓
Notify all dependent services
    ↓
Persist configuration
```

## State Management

### Client-side State (Zustand)

```typescript
interface AppState {
  // UI state
  sidebarOpen: boolean;
  currentView: 'chat' | 'skills' | 'settings' | 'models';

  // Skills state
  skills: Skill[];
  enabledSkills: string[];
  activeSkill?: string;

  // Models state
  models: ModelInfo[];
  activeModel: string;

  // Chat state
  conversations: Conversation[];
  currentConversation?: string;

  // Config state
  config: AppConfig;

  // Actions
  setSidebarOpen: (open: boolean) => void;
  enableSkill: (skillId: string) => void;
  disableSkill: (skillId: string) => void;
  switchModel: (modelId: string) => void;
  sendMessage: (content: string) => Promise<void>;
}
```

### Persistent State

Stored in:
- **macOS**: `~/Library/Application Support/LocalClaw/`
- **Windows**: `%APPDATA%/LocalClaw/`
- **Linux**: `~/.config/LocalClaw/`

Data structure:
```
config/
├── skills.json          # Skills configuration
├── models.json          # Models configuration
├── channels.json        # Channel integrations
└── app.json             # App settings

data/
├── conversations/       # Chat history
├── skills/              # User-installed skills
└── cache/               # Cached data

logs/
└── app.log              # Application logs
```

## Security Architecture

### Data Protection

- **Local storage**: All user data stored locally by default
- **Encryption**: Sensitive data encrypted at rest
- **API Keys**: Stored in OS keychain/credential manager
- **Network**: HTTPS/TLS for all external communications

### Sandbox (Electron)

- Context isolation enabled
- Node integration disabled in renderer
- Content Security Policy (CSP)
- Navigation restrictions

### Skill Sandboxing

```typescript
interface SkillSandbox {
  // Resource limits
  maxExecutionTime: number;
  maxMemoryUsage: number;
  maxNetworkRequests: number;

  // Permission checks
  checkPermission(permission: string): boolean;
  requestPermission(permission: string): Promise<boolean>;

  // Audit logging
  logAction(action: SkillAction): void;
}
```

## Performance Optimization

### Startup Time

- Lazy load packages
- Code splitting
- Optimized dependency tree
- Cached compiled code

### Runtime Performance

- Web Workers for heavy computations
- Virtual scrolling for large lists
- Debounced API calls
- Response streaming

### Memory Management

- Skill unloading when not in use
- Conversation history pagination
- Image/media optimization
- Memory leak monitoring

## Error Handling

### Error Categories

```typescript
enum ErrorCategory {
  USER_INPUT = 'USER_INPUT',           // User error
  SKILL_EXECUTION = 'SKILL_EXECUTION', // Skill error
  MODEL_API = 'MODEL_API',             // Model provider error
  NETWORK = 'NETWORK',                 // Network error
  SYSTEM = 'SYSTEM',                   // System error
}

interface AppError {
  category: ErrorCategory;
  code: string;
  message: string;
  details?: any;
  retryable: boolean;
  recoverable: boolean;
}
```

### Error Recovery

- Automatic retry for transient errors
- Graceful degradation
- User-friendly error messages
- Error reporting (opt-in)

## Monitoring & Observability

### Metrics Collection

```typescript
interface Metrics {
  // Performance metrics
  responseTime: number[];
  memoryUsage: number;
  cpuUsage: number;

  // Usage metrics
  skillsExecuted: Map<string, number>;
  modelCalls: Map<string, number>;
  totalTokens: number;

  // Error metrics
  errors: Map<ErrorCategory, number>;
  crashCount: number;
}
```

### Logging

- Structured logging (JSON format)
- Log levels: DEBUG, INFO, WARN, ERROR
- Log rotation
- Remote logging (opt-in)

### Telemetry (Opt-in)

- Anonymous usage statistics
- Feature usage tracking
- Performance metrics
- Error reporting

## Deployment Architecture

### Desktop Application

```
Development Build
    ↓
Electron Builder / Tauri CLI
    ↓
Platform-specific Installers
├─ Windows: .exe (NSIS)
├─ macOS: .dmg (DMG)
└─ Linux: .AppImage, .deb, .rpm
    ↓
Distribution Channels
├─ Official website
├─ GitHub Releases
└─ Package managers (Homebrew, Snap, etc.)
```

### Auto-update Flow

```
App启动
    ↓
检查更新 (API服务)
    ↓
有新版本?
    ├─ 是 → 下载更新包
    │        ↓
    │     验证签名
    │        ↓
    │     安装更新
    │        ↓
    │     重启应用
    │
    └─ 否 → 正常运行
```

## Technology Stack

### Frontend

- **Framework**: React 18
- **State**: Zustand
- **Styling**: TailwindCSS + shadcn/ui
- **Build**: Vite
- **Desktop**: Electron (primary) / Tauri (future)

### Backend

- **Runtime**: Node.js 18+
- **Framework**: Express (API service)
- **Database**: PostgreSQL (optional)
- **Cache**: Redis (optional)

### DevOps

- **Build**: Turborepo
- **Testing**: Vitest + Playwright
- **Linting**: ESLint + Prettier
- **CI/CD**: GitHub Actions
- **Container**: Docker
- **Orchestration**: Kubernetes (optional)

## Future Enhancements

1. **Multi-language Support**: i18n for global users
2. **Offline Mode**: Local LLM integration (Ollama)
3. **Collaboration Features**: Team workspaces
4. **Advanced Analytics**: Usage insights and recommendations
5. **Plugin System**: Third-party extensibility
6. **Mobile Apps**: iOS and Android companions

---

Last updated: 2026-03-11
