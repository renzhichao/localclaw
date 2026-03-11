# LocalClaw Project Structure

This document provides a detailed explanation of the LocalClaw project structure.

## Root Directory

```
localclaw/
├── apps/                    # Frontend applications
├── packages/                # Shared packages
├── services/                # Backend services
├── specs/                   # Specification templates
├── scripts/                 # DevOps scripts
├── infra/                   # Infrastructure
├── tests/                   # Test suites
├── docs/                    # Documentation
├── examples/                # Example implementations
├── tools/                   # Development tools
├── .github/                 # GitHub configurations
├── package.json             # Root package.json
├── turbo.json               # Turborepo configuration
├── tsconfig.json            # TypeScript configuration
├── .eslintrc.js             # ESLint configuration
├── .prettierrc              # Prettier configuration
├── .gitignore               # Git ignore rules
└── README.md                # Project overview
```

## apps/

Frontend applications.

```
apps/
└── desktop/                 # Electron desktop application
    ├── src/
    │   ├── main/           # Main process (Electron)
    │   │   ├── index.ts    # Entry point
    │   │   ├── ipc/        # IPC handlers
    │   │   └── window/     # Window management
    │   ├── renderer/       # Renderer process (React)
    │   │   ├── App.tsx     # Root component
    │   │   ├── pages/      # Page components
    │   │   ├── components/ # Reusable components
    │   │   └── hooks/      # Custom hooks
    │   └── shared/         # Shared code
    ├── public/             # Static assets
    ├── build/              # Build resources (icons, etc.)
    ├── package.json        # App dependencies
    └── vite.config.ts      # Vite configuration
```

## packages/

Shared packages used across applications.

```
packages/
├── gateway/                # OpenClaw Gateway wrapper
│   ├── src/
│   │   ├── process.ts      # Process management
│   │   ├── ipc.ts          # IPC communication
│   │   └── health.ts       # Health monitoring
│   ├── dist/               # Build output
│   └── package.json
│
├── skills/                 # Skills engine and library
│   ├── src/
│   │   ├── engine.ts       # Core engine
│   │   ├── loader.ts       # Skill loader
│   │   ├── executor.ts     # Skill executor
│   │   ├── skills/         # Built-in skills
│   │   │   ├── content-creation/
│   │   │   ├── office-efficiency/
│   │   │   ├── code-development/
│   │   │   ├── financial-research/
│   │   │   └── marketing-promotion/
│   │   └── templates/      # Prompt templates
│   ├── dist/
│   └── package.json
│
├── models/                 # Model provider integrations
│   ├── src/
│   │   ├── manager.ts      # Model manager
│   │   ├── providers/      # Model providers
│   │   │   ├── glm.ts
│   │   │   ├── deepseek.ts
│   │   │   ├── minimax.ts
│   │   │   └── base.ts
│   │   └── utils/          # Utilities
│   ├── dist/
│   └── package.json
│
├── types/                  # Shared TypeScript types
│   ├── src/
│   │   ├── gateway.ts      # Gateway types
│   │   ├── skills.ts       # Skill types
│   │   ├── models.ts       # Model types
│   │   ├── config.ts       # Configuration types
│   │   └── index.ts        # Export all types
│   ├── dist/
│   └── package.json
│
└── ui/                     # Shared React components
    ├── src/
    │   ├── components/     # Reusable components
    │   │   ├── Button/
    │   │   ├── Card/
    │   │   ├── Input/
    │   │   └── ...
    │   ├── layouts/        # Layout components
    │   ├── hooks/          # Shared hooks
    │   ├── utils/          # UI utilities
    │   └── index.ts
    ├── dist/
    └── package.json
```

## services/

Backend services (optional, for cloud deployment).

```
services/
├── api/                    # REST API service
│   ├── src/
│   │   ├── routes/         # API routes
│   │   ├── controllers/    # Controllers
│   │   ├── services/       # Business logic
│   │   └── middleware/     # Express middleware
│   ├── dist/
│   └── package.json
│
├── market/                 # Skills marketplace service
│   ├── src/
│   ├── dist/
│   └── package.json
│
└── update/                 # Auto-update service
    ├── src/
    ├── dist/
    └── package.json
```

## specs/

Specification templates for APIs, skills, and models.

```
specs/
├── api/                    # API specifications
│   ├── gateway-api.md
│   ├── skills-api.md
│   └── models-api.md
│
├── skills/                 # Skill specifications
│   ├── skill-spec-template.md
│   ├── content-creation/
│   │   ├── xiaohongshu-writer.md
│   │   └── ...
│   └── office-efficiency/
│
└── models/                 # Model specifications
    ├── model-spec-template.md
    ├── glm.md
    ├── deepseek.md
    └── minimax.md
```

## scripts/

DevOps scripts for development, building, and deployment.

```
scripts/
├── dev/                    # Development scripts
│   └── dev.sh              # Development setup
│
├── build/                  # Build scripts
│   └── build.sh            # Build automation
│
├── deploy/                 # Deployment scripts
│   └── release.sh          # Release management
│
└── ci/                     # CI/CD scripts
    └── ci.sh               # Pipeline automation
```

## infra/

Infrastructure as code.

```
infra/
├── docker/                 # Docker configurations
│   ├── Dockerfile          # Main image
│   ├── Dockerfile.api      # API service image
│   └── docker-compose.yml  # Local development
│
├── k8s/                    # Kubernetes manifests
│   ├── deployment.yaml     # Deployment config
│   ├── service.yaml        # Service config
│   ├── ingress.yaml        # Ingress config
│   └── configmap.yaml      # Configuration
│
└── terraform/              # Terraform configurations
    ├── main.tf             # Main configuration
    ├── variables.tf        # Variables
    └── outputs.tf          # Outputs
```

## tests/

Test suites.

```
tests/
├── e2e/                    # End-to-end tests
│   ├── desktop.spec.ts     # Desktop app tests
│   └── api.spec.ts         # API tests
│
└── unit/                   # Unit tests
    ├── gateway/            # Gateway tests
    ├── skills/             # Skills tests
    └── models/             # Models tests
```

## docs/

Project documentation.

```
docs/
├── ARCHITECTURE.md         # System architecture
├── DEVELOPMENT.md          # Development guide
├── SKILL_DEVELOPMENT.md    # Skill development guide
├── MODEL_INTEGRATION.md    # Model integration guide
├── API_REFERENCE.md        # API documentation
├── DEPLOYMENT.md           # Deployment guide
└── CONTRIBUTING.md         # Contributing guidelines
```

## examples/

Example implementations and tutorials.

```
examples/
├── skills/                 # Example skills
│   ├── simple-skill/
│   └── advanced-skill/
│
└── integrations/           # Example integrations
    ├── feishu-bot/
    └── dingtalk-bot/
```

## tools/

Development tool configurations.

```
tools/
├── eslint/                 # ESLint configurations
│   ├── base.js            # Base rules
│   ├── react.js           # React rules
│   └── typescript.js      # TypeScript rules
│
├── prettier/              # Prettier configurations
│   └── index.js
│
└── tsconfig/              # TypeScript configurations
    ├── base.json          # Base config
    ├── react.json         # React config
    └── node.json          # Node.js config
```

## File Naming Conventions

### Source Files

- **Components**: PascalCase (e.g., `SkillCard.tsx`)
- **Utilities**: camelCase (e.g., `formatTokens.ts`)
- **Hooks**: camelCase with 'use' prefix (e.g., `useSkillExecution.ts`)
- **Types**: PascalCase (e.g., `SkillConfig.ts`)
- **Constants**: SCREAMING_SNAKE_CASE (e.g., `API_ENDPOINTS.ts`)

### Configuration Files

- `*.config.ts` - Tool configurations (e.g., `vite.config.ts`)
- `*.json` - Package and data files
- `*.md` - Documentation
- `Dockerfile*` - Docker configurations
- `*.yaml` - Kubernetes/Terraform configs

## Import Paths

Workspace packages use workspace protocol:

```typescript
// Import from packages
import { Skill } from '@localclaw/skills';
import { ModelProvider } from '@localclaw/models';
import { GatewayConfig } from '@localclaw/types';
import { Button } from '@localclaw/ui';

// Import from app
import { App } from '@localclaw/desktop';
```

## Build Outputs

```
dist/                      # Build outputs (gitignored)
├── apps/
│   └── desktop/
├── packages/
│   ├── gateway/
│   ├── skills/
│   ├── models/
│   ├── types/
│   └── ui/
└── services/
```

---

Last updated: 2026-03-11
