# Model Integration Specification Template

**Model ID**: `model-provider-model-name`
**Version**: 1.0.0
**Status**: Draft | Review | Approved | Deprecated
**Last Updated**: YYYY-MM-DD

## Overview

**Model Name**: 模型名称
**Provider**: 提供商 (GLM | DeepSeek | MiniMax | OpenAI | Anthropic | Qwen | Other)
**Description**: 模型简介

## Model Capabilities

```yaml
model_id: model-provider-model-name
provider: GLM
model_name: GLM-5
version: latest
type: chat | completion | embedding | multimodal

capabilities:
  streaming: true
  function_calling: true
  vision: false
  context_length: 128000
  max_output_tokens: 4096

performance:
  avg_latency_ms: 1500
  tokens_per_second: 50
  quality_score: 4.5/5.0
```

## API Configuration

### Endpoint

```typescript
interface ModelConfig {
  baseURL: string;
  apiKey: string;
  model: string;
  headers?: Record<string, string>;
}

const config: ModelConfig = {
  baseURL: 'https://api.example.com/v1',
  apiKey: process.env.MODEL_API_KEY,
  model: 'model-name',
  headers: {
    'Custom-Header': 'value',
  },
};
```

### Request Format

```typescript
interface ChatRequest {
  model: string;
  messages: Message[];
  stream?: boolean;
  temperature?: number;
  max_tokens?: number;
  top_p?: number;
  functions?: Function[];
  function_call?: 'auto' | 'none' | { name: string };
}

interface Message {
  role: 'system' | 'user' | 'assistant' | 'function';
  content: string;
  name?: string;
  function_call?: FunctionCall;
}
```

### Response Format

```typescript
interface ChatResponse {
  id: string;
  object: 'chat.completion' | 'chat.completion.chunk';
  created: number;
  model: string;
  choices: Choice[];
  usage?: Usage;
}

interface Choice {
  index: number;
  message: Message;
  finish_reason: 'stop' | 'length' | 'function_call' | 'content_filter';
}

interface Usage {
  prompt_tokens: number;
  completion_tokens: number;
  total_tokens: number;
}
```

## Pricing

| Model | Input (per 1K tokens) | Output (per 1K tokens) | Notes |
|-------|----------------------|-----------------------|-------|
| Standard | ¥0.012 | ¥0.012 | - |
| Premium | ¥0.05 | ¥0.05 | - |

**Example Cost Calculation**:
```
Input: 1000 tokens
Output: 500 tokens
Cost: (1000 * 0.012 + 500 * 0.012) / 1000 = ¥0.018
```

## Rate Limits

| Plan | Requests/Minute | Tokens/Minute | Concurrent Requests |
|------|-----------------|---------------|---------------------|
| Free | 10 | 30,000 | 1 |
| Basic | 60 | 150,000 | 5 |
| Pro | 100 | 300,000 | 10 |
| Enterprise | Custom | Custom | Custom |

## Integration Code

### Basic Implementation

```typescript
import { ModelProvider } from '@localclaw/models';

export class GLMProvider implements ModelProvider {
  private config: ModelConfig;

  constructor(config: ModelConfig) {
    this.config = config;
  }

  async chat(request: ChatRequest): Promise<ChatResponse> {
    const response = await fetch(`${this.config.baseURL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.config.apiKey}`,
        ...this.config.headers,
      },
      body: JSON.stringify({
        model: this.config.model,
        ...request,
      }),
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.statusText}`);
    }

    return response.json();
  }

  async chatStream(
    request: ChatRequest
  ): AsyncGenerator<ChatResponse, void, unknown> {
    const response = await fetch(`${this.config.baseURL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.config.apiKey}`,
        ...this.config.headers,
      },
      body: JSON.stringify({
        model: this.config.model,
        stream: true,
        ...request,
      }),
    });

    const reader = response.body?.getReader();
    if (!reader) {
      throw new Error('Response body is not readable');
    }

    const decoder = new TextDecoder();
    let buffer = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() || '';

      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const data = line.slice(6);
          if (data === '[DONE]') return;

          try {
            const parsed = JSON.parse(data);
            yield parsed;
          } catch (e) {
            console.error('Failed to parse SSE data:', e);
          }
        }
      }
    }
  }

  supportsStreaming(): boolean {
    return true;
  }

  supportsFunctionCalling(): boolean {
    return true;
  }

  getMaxTokens(): number {
    return 128000;
  }
}
```

## Error Handling

```typescript
enum ModelErrorCode {
  INVALID_API_KEY = 'INVALID_API_KEY',
  RATE_LIMIT_EXCEEDED = 'RATE_LIMIT_EXCEEDED',
  CONTEXT_LENGTH_EXCEEDED = 'CONTEXT_LENGTH_EXCEEDED',
  SERVER_ERROR = 'SERVER_ERROR',
  NETWORK_ERROR = 'NETWORK_ERROR',
}

interface ModelError {
  code: ModelErrorCode;
  message: string;
  details?: any;
  retryable: boolean;
  retryAfter?: number; // seconds
}

class ModelProviderError extends Error implements ModelError {
  code: ModelErrorCode;
  details?: any;
  retryable: boolean;
  retryAfter?: number;

  constructor(
    code: ModelErrorCode,
    message: string,
    details?: any,
    retryable = false,
    retryAfter?: number
  ) {
    super(message);
    this.name = 'ModelProviderError';
    this.code = code;
    this.details = details;
    this.retryable = retryable;
    this.retryAfter = retryAfter;
  }
}

// Usage example
try {
  const response = await provider.chat(request);
} catch (error) {
  if (error instanceof ModelProviderError) {
    if (error.retryable && error.retryAfter) {
      // Retry after delay
      await sleep(error.retryAfter * 1000);
      // Retry logic
    }
  }
}
```

## Testing

```typescript
describe('GLMProvider', () => {
  let provider: GLMProvider;

  beforeEach(() => {
    provider = new GLMProvider({
      baseURL: 'https://api.example.com/v1',
      apiKey: 'test-key',
      model: 'glm-5',
    });
  });

  describe('chat', () => {
    it('should return chat completion', async () => {
      const request: ChatRequest = {
        model: 'glm-5',
        messages: [
          { role: 'user', content: 'Hello' },
        ],
      };

      const response = await provider.chat(request);

      expect(response).toBeDefined();
      expect(response.choices).toHaveLength(1);
      expect(response.choices[0].message.role).toBe('assistant');
    });

    it('should handle streaming responses', async () => {
      const request: ChatRequest = {
        model: 'glm-5',
        messages: [
          { role: 'user', content: 'Hello' },
        ],
        stream: true,
      };

      const chunks = [];
      for await (const chunk of provider.chatStream(request)) {
        chunks.push(chunk);
      }

      expect(chunks.length).toBeGreaterThan(0);
    });

    it('should handle errors', async () => {
      const invalidProvider = new GLMProvider({
        baseURL: 'https://api.example.com/v1',
        apiKey: 'invalid-key',
        model: 'glm-5',
      });

      await expect(invalidProvider.chat({
        model: 'glm-5',
        messages: [{ role: 'user', content: 'Hello' }],
      })).rejects.toThrow(ModelProviderError);
    });
  });
});
```

## Monitoring & Metrics

```typescript
interface ModelMetrics {
  requestCount: number;
  successCount: number;
  errorCount: number;
  avgLatency: number;
  p50Latency: number;
  p95Latency: number;
  p99Latency: number;
  totalTokens: number;
  totalCost: number;
}

// Metrics collection example
class MetricsCollector {
  private metrics: Map<string, ModelMetrics> = new Map();

  recordRequest(modelId: string, latency: number, tokens: number, success: boolean) {
    const existing = this.metrics.get(modelId) || {
      requestCount: 0,
      successCount: 0,
      errorCount: 0,
      avgLatency: 0,
      p50Latency: 0,
      p95Latency: 0,
      p99Latency: 0,
      totalTokens: 0,
      totalCost: 0,
    };

    existing.requestCount++;
    if (success) existing.successCount++;
    else existing.errorCount++;

    // Update latency percentiles
    // Update token count and cost

    this.metrics.set(modelId, existing);
  }

  getMetrics(modelId: string): ModelMetrics | undefined {
    return this.metrics.get(modelId);
  }
}
```

## Best Practices

1. **Always implement retry logic** for transient errors
2. **Use streaming** for long responses to improve UX
3. **Implement rate limiting** on client side
4. **Cache responses** where appropriate
5. **Monitor costs** with token counting
6. **Validate inputs** before sending to API
7. **Sanitize outputs** before displaying to users

## Changelog

### Version 1.0.0 (YYYY-MM-DD)
- Initial model integration
- Basic chat completion support
- Streaming support
- Function calling support
