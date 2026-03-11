import { ModelRequest, ModelResponse } from '@localclaw/types';

export abstract class BaseProvider {
  protected config: { apiKey: string; baseUrl?: string };

  constructor(config: { apiKey: string; baseUrl?: string }) {
    this.config = config;
  }

  abstract chat(request: ModelRequest): Promise<ModelResponse>;
  abstract chatStream(request: ModelRequest): AsyncIterable<ModelResponse>;
  abstract supportsStreaming(): boolean;

  protected async fetchAPI(url: string, body: unknown): Promise<Response> {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${this.config.apiKey}`,
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      throw new Error(`API request failed: ${response.statusText}`);
    }

    return response;
  }

  protected formatMessages(messages: ModelRequest['messages']): unknown[] {
    return messages.map((msg) => ({
      role: msg.role,
      content: msg.content,
    }));
  }
}
