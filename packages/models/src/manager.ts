import { ModelConfig, ModelInfo, ModelRequest, ModelResponse, UsageStats } from '@localclaw/types';
import { GLMProvider, DeepSeekProvider, MiniMaxProvider } from './providers';

export class ModelsManager {
  private models: Map<string, ModelConfig> = new Map();
  private activeModel: string | null = null;
  private stats: Map<string, UsageStats> = new Map();

  addModel(config: ModelConfig): void {
    this.models.set(config.id, config);
    this.stats.set(config.id, {
      totalRequests: 0,
      totalTokens: 0,
      totalCost: 0,
      averageResponseTime: 0,
    });
  }

  removeModel(modelId: string): void {
    this.models.delete(modelId);
    this.stats.delete(modelId);
    if (this.activeModel === modelId) {
      this.activeModel = null;
    }
  }

  listModels(): ModelInfo[] {
    return Array.from(this.models.values()).map((config) => ({
      id: config.id,
      name: config.name,
      provider: config.provider,
      model: config.model,
      enabled: true,
      supportsStreaming: this.supportsStreaming(config.provider),
    }));
  }

  switchModel(modelId: string): void {
    if (!this.models.has(modelId)) {
      throw new Error(`Model ${modelId} not found`);
    }
    this.activeModel = modelId;
  }

  async execute(request: ModelRequest): Promise<ModelResponse> {
    if (!this.activeModel) {
      throw new Error('No active model selected');
    }

    const config = this.models.get(this.activeModel);
    if (!config) {
      throw new Error(`Active model ${this.activeModel} not found`);
    }

    const startTime = Date.now();
    const response = await this.createProvider(config).chat(request);
    const duration = Date.now() - startTime;

    // Update stats
    const stats = this.stats.get(this.activeModel);
    if (stats) {
      stats.totalRequests++;
      stats.totalTokens += response.usage.totalTokens;
      stats.averageResponseTime =
        (stats.averageResponseTime * (stats.totalRequests - 1) + duration) / stats.totalRequests;
    }

    return response;
  }

  async *executeStream(request: ModelRequest): AsyncIterable<ModelResponse> {
    if (!this.activeModel) {
      throw new Error('No active model selected');
    }

    const config = this.models.get(this.activeModel);
    if (!config) {
      throw new Error(`Active model ${this.activeModel} not found`);
    }

    const provider = this.createProvider(config);
    if (!provider.supportsStreaming()) {
      throw new Error('Model does not support streaming');
    }

    yield* provider.chatStream(request);
  }

  getUsageStats(modelId: string): UsageStats | undefined {
    return this.stats.get(modelId);
  }

  private createProvider(config: ModelConfig) {
    switch (config.provider) {
      case 'glm':
        return new GLMProvider({ apiKey: config.apiKey, model: config.model });
      case 'deepseek':
        return new DeepSeekProvider({ apiKey: config.apiKey, model: config.model });
      case 'minimax':
        return new MiniMaxProvider({ apiKey: config.apiKey, model: config.model });
      default:
        throw new Error(`Unsupported provider: ${config.provider}`);
    }
  }

  private supportsStreaming(provider: string): boolean {
    return provider === 'glm' || provider === 'deepseek';
  }
}
