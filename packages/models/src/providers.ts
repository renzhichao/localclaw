import { ModelRequest, ModelResponse } from '@localclaw/types';
import { BaseProvider } from './base';

export class GLMProvider extends BaseProvider {
  private readonly baseUrl = 'https://open.bigmodel.cn/api/paas/v4/chat/completions';
  private readonly model: string;

  constructor(config: { apiKey: string; model?: string }) {
    super(config);
    this.model = config.model || 'glm-4-flash';
  }

  async chat(request: ModelRequest): Promise<ModelResponse> {
    const response = await this.fetchAPI(this.baseUrl, {
      model: this.model,
      messages: this.formatMessages(request.messages),
      temperature: request.temperature ?? 0.7,
      max_tokens: request.maxTokens ?? 2000,
      stream: false,
    });

    const data = await response.json();

    return {
      content: data.choices[0].message.content,
      usage: {
        promptTokens: data.usage.prompt_tokens,
        completionTokens: data.usage.completion_tokens,
        totalTokens: data.usage.total_tokens,
      },
      model: this.model,
    };
  }

  async *chatStream(request: ModelRequest): AsyncIterable<ModelResponse> {
    const response = await fetch(this.baseUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${this.config.apiKey}`,
      },
      body: JSON.stringify({
        model: this.model,
        messages: this.formatMessages(request.messages),
        temperature: request.temperature ?? 0.7,
        max_tokens: request.maxTokens ?? 2000,
        stream: true,
      }),
    });

    const reader = response.body?.getReader();
    if (!reader) throw new Error('No response body');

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
            const content = parsed.choices[0]?.delta?.content;
            if (content) {
              yield {
                content,
                usage: { promptTokens: 0, completionTokens: 0, totalTokens: 0 },
                model: this.model,
              };
            }
          } catch {
            // Skip invalid JSON
          }
        }
      }
    }
  }

  supportsStreaming(): boolean {
    return true;
  }
}

export class DeepSeekProvider extends BaseProvider {
  private readonly baseUrl = 'https://api.deepseek.com/v1/chat/completions';
  private readonly model: string;

  constructor(config: { apiKey: string; model?: string }) {
    super(config);
    this.model = config.model || 'deepseek-chat';
  }

  async chat(request: ModelRequest): Promise<ModelResponse> {
    const response = await this.fetchAPI(this.baseUrl, {
      model: this.model,
      messages: this.formatMessages(request.messages),
      temperature: request.temperature ?? 0.7,
      max_tokens: request.maxTokens ?? 2000,
    });

    const data = await response.json();

    return {
      content: data.choices[0].message.content,
      usage: {
        promptTokens: data.usage.prompt_tokens,
        completionTokens: data.usage.completion_tokens,
        totalTokens: data.usage.total_tokens,
      },
      model: this.model,
    };
  }

  async *chatStream(request: ModelRequest): AsyncIterable<ModelResponse> {
    const response = await fetch(this.baseUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${this.config.apiKey}`,
      },
      body: JSON.stringify({
        model: this.model,
        messages: this.formatMessages(request.messages),
        temperature: request.temperature ?? 0.7,
        max_tokens: request.maxTokens ?? 2000,
        stream: true,
      }),
    });

    const reader = response.body?.getReader();
    if (!reader) throw new Error('No response body');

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
            const content = parsed.choices[0]?.delta?.content;
            if (content) {
              yield {
                content,
                usage: { promptTokens: 0, completionTokens: 0, totalTokens: 0 },
                model: this.model,
              };
            }
          } catch {
            // Skip invalid JSON
          }
        }
      }
    }
  }

  supportsStreaming(): boolean {
    return true;
  }
}

export class MiniMaxProvider extends BaseProvider {
  private readonly baseUrl: string;
  private readonly model: string;

  constructor(config: { apiKey: string; model?: string; groupId?: string }) {
    super(config);
    this.model = config.model || 'abab6.5s-chat';
    this.baseUrl = `https://api.minimax.chat/v1/text/chatcompletion_v2?GroupId=${config.groupId || ''}`;
  }

  async chat(request: ModelRequest): Promise<ModelResponse> {
    const response = await this.fetchAPI(this.baseUrl, {
      model: this.model,
      messages: this.formatMessages(request.messages),
      temperature: request.temperature ?? 0.7,
      tokens_to_generate: request.maxTokens ?? 2000,
    });

    const data = await response.json();

    return {
      content: data.choices[0].text,
      usage: {
        promptTokens: data.usage.total_tokens,
        completionTokens: 0,
        totalTokens: data.usage.total_tokens,
      },
      model: this.model,
    };
  }

  async *chatStream(_request: ModelRequest): AsyncIterable<ModelResponse> {
    throw new Error('MiniMax streaming not implemented');
  }

  supportsStreaming(): boolean {
    return false;
  }
}
