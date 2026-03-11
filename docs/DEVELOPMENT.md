# LocalClaw Development Guide

## Prerequisites

### Required Tools

- **Node.js**: 18.0.0 or higher
- **npm**: 9.0.0 or higher
- **Git**: Latest version

### Optional Tools

- **Docker**: For containerized development
- **kubectl**: For Kubernetes development
- **make**: For running build scripts

## Environment Setup

### 1. Clone and Install

```bash
# Clone the repository
git clone https://github.com/localclaw/localclaw.git
cd localclaw

# Run the setup script
chmod +x scripts/dev/dev.sh
./scripts/dev/dev.sh
```

### 2. Configure Environment Variables

Create a `.env.local` file:

```bash
cp .env.example .env.local
```

Update with your API keys:

```env
# Model API Keys
GLM_API_KEY=your_glm_api_key
DEEPSEEK_API_KEY=your_deepseek_api_key
MINIMAX_API_KEY=your_minimax_api_key

# Development Settings
NODE_ENV=development
APP_PORT=3000
GATEWAY_PORT=3001

# Feature Flags
ENABLE_TELEMETRY=false
ENABLE_UPDATES=true
```

## Development Workflow

### Starting Development Servers

```bash
# Start all services in development mode
npm run dev

# Start specific package
cd packages/gateway
npm run dev

# Start desktop app
cd apps/desktop
npm run dev
```

### Building Packages

```bash
# Build all packages
npm run build

# Build specific package
npm run build -- --filter=@localclaw/gateway

# Clean build
npm run clean && npm run build
```

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm run test:coverage

# Run specific test file
npm test -- skills/engine.test.ts
```

### Linting and Formatting

```bash
# Run linter
npm run lint

# Fix linting issues
npm run lint -- --fix

# Format code
npm run format

# Format specific file
npm run format -- packages/gateway/src/index.ts
```

## Project Structure

### Monorepo Organization

LocalClaw uses a monorepo structure managed by **Turborepo**:

```
localclaw/
├── apps/                   # Frontend applications
│   └── desktop/            # Electron desktop app
├── packages/               # Shared packages
│   ├── gateway/            # Gateway manager
│   ├── skills/             # Skills engine
│   ├── models/             # Model providers
│   ├── types/              # TypeScript types
│   └── ui/                 # UI components
└── services/               # Backend services
```

### Package Dependencies

```
@localclaw/desktop
├── @localclaw/gateway
│   ├── @localclaw/skills
│   │   ├── @localclaw/models
│   │   └── @localclaw/types
│   └── @localclaw/types
└── @localclaw/ui
    └── @localclaw/types
```

## Coding Standards

### TypeScript Guidelines

#### Type Definitions

```typescript
// Good: Explicit types
interface UserConfig {
  name: string;
  age: number;
  preferences?: Preferences;
}

// Bad: Implicit any
function processConfig(config: any) {
  // ...
}
```

#### Async/Await

```typescript
// Good: Use async/await
async function fetchData(): Promise<Data> {
  const response = await fetch(url);
  return response.json();
}

// Avoid: Promise chains (unless necessary)
function fetchData(): Promise<Data> {
  return fetch(url).then(r => r.json());
}
```

#### Error Handling

```typescript
// Good: Specific error types
class SkillExecutionError extends Error {
  constructor(
    public skillId: string,
    message: string,
    public details?: unknown
  ) {
    super(message);
    this.name = 'SkillExecutionError';
  }
}

// Good: Error handling in async functions
async function executeSkill(skillId: string) {
  try {
    return await SkillsEngine.execute(skillId);
  } catch (error) {
    if (error instanceof SkillExecutionError) {
      logger.error(`Skill ${error.skillId} failed:`, error.details);
    }
    throw error;
  }
}
```

### React Guidelines

#### Component Structure

```typescript
// Good: Functional component with hooks
interface SkillCardProps {
  skill: Skill;
  onEnable: (id: string) => void;
  onDisable: (id: string) => void;
}

export function SkillCard({ skill, onEnable, onDisable }: SkillCardProps) {
  const [isEnabled, setIsEnabled] = useState(skill.enabled);

  const handleToggle = useCallback(() => {
    if (isEnabled) {
      onDisable(skill.id);
    } else {
      onEnable(skill.id);
    }
    setIsEnabled(!isEnabled);
  }, [isEnabled, skill.id, onEnable, onDisable]);

  return (
    <div className="skill-card">
      <h3>{skill.name}</h3>
      <p>{skill.description}</p>
      <button onClick={handleToggle}>
        {isEnabled ? 'Disable' : 'Enable'}
      </button>
    </div>
  );
}
```

#### State Management with Zustand

```typescript
// Good: Simple store with actions
interface SkillStore {
  skills: Map<string, Skill>;
  addSkill: (skill: Skill) => void;
  removeSkill: (id: string) => void;
  getSkill: (id: string) => Skill | undefined;
}

export const useSkillStore = create<SkillStore>((set, get) => ({
  skills: new Map(),

  addSkill: (skill) =>
    set((state) => ({
      skills: new Map(state.skills).set(skill.id, skill),
    })),

  removeSkill: (id) =>
    set((state) => {
      const skills = new Map(state.skills);
      skills.delete(id);
      return { skills };
    }),

  getSkill: (id) => get().skills.get(id),
}));
```

### File Naming Conventions

```
components/           # PascalCase
  SkillCard.tsx
  ModelSelector.tsx

hooks/               # camelCase with 'use' prefix
  useSkillExecution.ts
  useModelProvider.ts

utils/               # camelCase
  formatTokens.ts
  calculateCost.ts

types/               # PascalCase for interfaces
  Skill.ts
  ModelConfig.ts

constants/           # SCREAMING_SNAKE_CASE
  API_ENDPOINTS.ts
  ERROR_CODES.ts
```

## Creating a New Skill

### 1. Create Skill Specification

Create a new file in `specs/skills/my-new-skill.md`:

```markdown
# My New Skill

**Skill ID**: category-my-new-skill
**Version**: 1.0.0
**Status**: Draft
**Category**: content-creation

## Overview
...

## Configuration
...

## Prompt Templates
...

## Examples
...
```

### 2. Implement Skill

Create `packages/skills/src/skills/my-new-skill.ts`:

```typescript
import { Skill, SkillInput, SkillOutput } from '@localclaw/skills';

export const myNewSkill: Skill = {
  id: 'category-my-new-skill',
  name: 'My New Skill',
  category: 'content-creation',
  version: '1.0.0',

  config: {
    parameters: [
      {
        name: 'input',
        type: 'text',
        label: 'Input Text',
        required: true,
      },
    ],
  },

  async execute(input: SkillInput): Promise<SkillOutput> {
    // Implementation here
    return {
      success: true,
      result: {
        content: 'Processed result',
      },
    };
  },
};
```

### 3. Register Skill

Add to `packages/skills/src/index.ts`:

```typescript
export * from './skills/my-new-skill';
```

### 4. Write Tests

Create `packages/skills/src/skills/my-new-skill.test.ts`:

```typescript
import { describe, it, expect } from 'vitest';
import { myNewSkill } from './my-new-skill';

describe('My New Skill', () => {
  it('should process input correctly', async () => {
    const result = await myNewSkill.execute({
      userMessage: 'test input',
      params: { input: 'test' },
    });

    expect(result.success).toBe(true);
    expect(result.result.content).toBeDefined();
  });
});
```

## Adding a New Model Provider

### 1. Create Model Specification

Create `specs/models/my-model.md`:

```markdown
# My Model Integration

**Model ID**: model-my-model
**Provider**: MyProvider
**Version**: 1.0.0
...

## API Configuration
...

## Integration Code
...
```

### 2. Implement Provider

Create `packages/models/src/providers/my-model.ts`:

```typescript
import { ModelProvider, ModelRequest, ModelResponse } from '@localclaw/models';

export class MyModelProvider implements ModelProvider {
  private config: ModelConfig;

  constructor(config: ModelConfig) {
    this.config = config;
  }

  async chat(request: ModelRequest): Promise<ModelResponse> {
    // Implementation
  }

  async chatStream(request: ModelRequest): AsyncIterator<ModelResponse> {
    // Implementation
  }

  supportsStreaming(): boolean {
    return true;
  }
}
```

### 3. Register Provider

Add to `packages/models/src/index.ts`:

```typescript
export * from './providers/my-model';
```

## Debugging

### Desktop App Debugging

```bash
# Run with DevTools enabled
cd apps/desktop
npm run dev:debug
```

### Gateway Debugging

```bash
# Run with debug logs
DEBUG=* npm run dev -- --filter=@localclaw/gateway
```

### VS Code Configuration

Create `.vscode/launch.json`:

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Debug Desktop App",
      "type": "node",
      "request": "launch",
      "cwd": "${workspaceFolder}/apps/desktop",
      "runtimeExecutable": "npm",
      "runtimeArgs": ["run", "dev:debug"],
      "console": "integratedTerminal",
      "restart": true,
      "protocol": "inspector"
    },
    {
      "name": "Debug Gateway",
      "type": "node",
      "request": "launch",
      "cwd": "${workspaceFolder}/packages/gateway",
      "runtimeExecutable": "npm",
      "runtimeArgs": ["run", "dev"],
      "console": "integratedTerminal",
      "restart": true
    }
  ]
}
```

## Performance Optimization

### Profiling

```bash
# Run with profiler
npm run dev -- --profile

# Generate flame graph
npm run profile:flame
```

### Memory Leaks

```bash
# Check for memory leaks
npm run check:memory
```

## Common Issues

### Port Already in Use

```bash
# Find process using port 3001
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

### Build Failures

```bash
# Clear build cache
rm -rf .turbo
npm run build
```

## Contributing

### Pull Request Process

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Ensure all tests pass
6. Submit a Pull Request

### Code Review Checklist

- [ ] Code follows project style guidelines
- [ ] Tests added/updated
- [ ] Documentation updated
- [ ] No console.log or debugging code
- [ ] No sensitive data in code

## Resources

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Electron Documentation](https://www.electronjs.org/docs)
- [Turborepo Documentation](https://turbo.build/repo/docs)
- [Vitest Documentation](https://vitest.dev)

---

Last updated: 2026-03-11
