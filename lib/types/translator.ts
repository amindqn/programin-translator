export type LanguageSlug =
  | 'auto'
  | 'c'
  | 'cpp'
  | 'csharp'
  | 'python'
  | 'julia'
  | 'javascript'
  | 'typescript'
  | 'java'
  | 'go'
  | 'rust'
  | 'php'
  | 'ruby'
  | 'kotlin'
  | 'swift';

export interface ProgrammingLanguage {
  id: LanguageSlug;
  label: string;
  description: string;
  sampleSnippet?: string;
  monacoLanguage?: string;
}

export interface TranslationJobInput {
  sourceLanguage: LanguageSlug;
  targetLanguage: Exclude<LanguageSlug, 'auto'>;
  sourceCode: string;
  instructions?: string;
}

export interface TranslationResult {
  id: string;
  createdAt: string;
  request: TranslationJobInput;
  translatedCode: string;
  model?: string;
  tokens?: number;
}

export interface TranslatorClient {
  translate(payload: TranslationJobInput): Promise<TranslationResult>;
}
