// Gateway Types
export interface GatewayConfig {
  port: number;
  host: string;
  maxConnections: number;
  timeout: number;
}

export interface GatewayMessage {
  id: string;
  type: string;
  payload: unknown;
}

export interface GatewayResponse {
  id: string;
  success: boolean;
  data?: unknown;
  error?: string;
}

export interface GatewayStatus {
  running: boolean;
  port?: number;
  uptime: number;
  memoryUsage: NodeJS.MemoryUsage;
}

// Skill Types
export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
  version: string;
  description: string;
  config: SkillConfig;
  execute(input: SkillInput): Promise<SkillOutput>;
}

export type SkillCategory =
  | 'content-creation'
  | 'office-efficiency'
  | 'code-development'
  | 'financial-research'
  | 'marketing-promotion';

export interface SkillConfig {
  parameters: SkillParameter[];
  temperature?: number;
  maxTokens?: number;
}

export interface SkillParameter {
  name: string;
  type: 'text' | 'number' | 'boolean' | 'select' | 'textarea';
  label: string;
  required: boolean;
  default?: unknown;
  options?: string[];
  placeholder?: string;
}

export interface SkillInput {
  userMessage: string;
  params: Record<string, unknown>;
  context?: Record<string, unknown>;
}

export interface SkillOutput {
  success: boolean;
  result?: {
    content: string;
    data?: Record<string, unknown>;
    metadata?: Record<string, unknown>;
  };
  error?: string;
}

export interface SkillMetadata {
  id: string;
  name: string;
  category: SkillCategory;
  version: string;
  description: string;
  enabled: boolean;
  usageCount: number;
}

// Model Types
export interface ModelConfig {
  id: string;
  name: string;
  provider: ModelProvider;
  apiKey: string;
  baseUrl?: string;
  model: string;
  maxTokens?: number;
  temperature?: number;
}

export type ModelProvider = 'glm' | 'deepseek' | 'minimax' | 'openai';

export interface ModelRequest {
  messages: ModelMessage[];
  temperature?: number;
  maxTokens?: number;
  stream?: boolean;
}

export interface ModelMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface ModelResponse {
  content: string;
  usage: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
  model: string;
}

export interface ModelInfo {
  id: string;
  name: string;
  provider: ModelProvider;
  model: string;
  enabled: boolean;
  supportsStreaming: boolean;
}

export interface UsageStats {
  totalRequests: number;
  totalTokens: number;
  totalCost: number;
  averageResponseTime: number;
}

// Config Types
export interface AppConfig {
  nodeEnv: 'development' | 'production';
  appPort: number;
  gatewayPort: number;
  enableTelemetry: boolean;
  enableUpdates: boolean;
  activeModel: string;
  enabledSkills: string[];
}

export interface ChannelConfig {
  type: 'feishu' | 'dingtalk' | 'wechat';
  enabled: boolean;
  webhookUrl?: string;
  appId?: string;
  appSecret?: string;
}

// Error Types
export class AppError extends Error {
  constructor(
    public category: ErrorCategory,
    public code: string,
    message: string,
    public details?: unknown
  ) {
    super(message);
    this.name = 'AppError';
  }
}

export enum ErrorCategory {
  USER_INPUT = 'USER_INPUT',
  SKILL_EXECUTION = 'SKILL_EXECUTION',
  MODEL_API = 'MODEL_API',
  NETWORK = 'NETWORK',
  SYSTEM = 'SYSTEM',
}
