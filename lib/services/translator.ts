import { buildTranslationPrompt } from '@/lib/utils/prompt';
import {
  TranslationJobInput,
  TranslationResult,
  TranslatorClient,
  TranslatorError,
} from '@/lib/types/translator';
import { sanitizeCodeFence } from '@/lib/utils/text';

interface GroqTranslatorConfig {
  model: string;
  apiKey?: string;
  apiBaseUrl?: string;
}

type GroqChatCompletionMessage = {
  role: 'system' | 'user' | 'assistant';
  content: string;
};

type GroqChatCompletionResponse = {
  id?: string;
  created?: number;
  model?: string;
  choices?: Array<{
    message?: GroqChatCompletionMessage;
    finish_reason?: string;
  }>;
  usage?: {
    prompt_tokens?: number;
    completion_tokens?: number;
    total_tokens?: number;
  };
};

type GroqErrorResponse = {
  error?: {
    message?: string;
    type?: string;
    code?: string | number;
  };
};

export class GroqTranslator implements TranslatorClient {
  private readonly model: string;
  private readonly apiKey?: string;
  private readonly apiBaseUrl: string;

  constructor({ model, apiKey, apiBaseUrl }: GroqTranslatorConfig) {
    this.model = model;
    this.apiKey = apiKey;
    const trimmedBaseUrl = apiBaseUrl?.trim();
    this.apiBaseUrl = trimmedBaseUrl
      ? trimmedBaseUrl.replace(/\/?$/, '')
      : 'https://api.groq.com/openai/v1';
  }

  async translate(payload: TranslationJobInput): Promise<TranslationResult> {
    if (!payload.sourceCode.trim().length) {
      throw new TranslatorError('EMPTY_CODE');
    }

    if (!this.apiKey) {
      throw new TranslatorError('MISSING_API_KEY');
    }

    const prompt = buildTranslationPrompt(payload);

    const response = await fetch(`${this.apiBaseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify({
        model: this.model,
        messages: [
          {
            role: 'system',
            content:
              'You are an elite senior software engineer and polyglot developer. Respond with code only, without additional explanations or formatting.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        temperature: 0.2,
        max_tokens: 2048,
      }),
    });

    const data = (await response.json()) as GroqChatCompletionResponse & GroqErrorResponse;

    if (!response.ok) {
      const message = data?.error?.message ?? 'Request failed';
      throw new TranslatorError('REMOTE_ERROR', message);
    }

    const rawOutput = data?.choices?.[0]?.message?.content ?? '';
    const translatedCode = sanitizeCodeFence(rawOutput);

    if (!translatedCode) {
      throw new TranslatorError('MISSING_RESPONSE');
    }

    const createdAt = data.created ? new Date(data.created * 1000).toISOString() : new Date().toISOString();

    return {
      id: data.id ?? crypto.randomUUID(),
      createdAt,
      request: payload,
      translatedCode,
      model: data.model ?? this.model,
      tokens: data.usage?.total_tokens,
    };
  }
}

const DEFAULT_MODEL = process.env.NEXT_PUBLIC_GROQ_MODEL ?? 'llama-3.1-70b-versatile';

export const translatorClient = new GroqTranslator({
  model: DEFAULT_MODEL,
  apiKey: process.env.NEXT_PUBLIC_GROQ_API_KEY,
  apiBaseUrl: process.env.NEXT_PUBLIC_GROQ_API_BASE_URL,
});
