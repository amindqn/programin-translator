import { LanguageSlug, TranslationJobInput } from '@/lib/types/translator';
import { PROGRAMMING_LANGUAGES } from '@/lib/constants/languages';

const languageLabelMap = new Map(
  PROGRAMMING_LANGUAGES.map((language) => [language.id, language.label]),
);

function resolveLanguageLabel(slug: LanguageSlug) {
  return languageLabelMap.get(slug) ?? slug.toUpperCase();
}

export function buildTranslationPrompt({
  sourceLanguage,
  targetLanguage,
  sourceCode,
  instructions,
}: TranslationJobInput) {
  const from =
    sourceLanguage === 'auto'
      ? 'the detected source language'
      : resolveLanguageLabel(sourceLanguage);
  const to = resolveLanguageLabel(targetLanguage);

  const supplementalInstruction = instructions?.trim().length
    ? `\nAdditional context: ${instructions.trim()}`
    : '';

  return `You are an expert polyglot software engineer and technical writer. Translate the following source code from ${from} to ${to}. Maintain the same functionality, side effects, performance characteristics, and idiomatic style of the target ecosystem. If idiomatic APIs differ, adjust accordingly while preserving behaviour.\n\nReturn only valid ${to} code without commentary, explanations, or markdown fences.\n\nSource code:\n<source>\n${sourceCode}\n</source>${supplementalInstruction}`;
}
