import * as yup from 'yup';

import { ValidationDictionary } from '@/lib/i18n/dictionaries';
import { LanguageSlug } from '@/lib/types/translator';

export interface TranslationFormSchema {
  sourceLanguage: LanguageSlug;
  targetLanguage: Exclude<LanguageSlug, 'auto'>;
  sourceCode: string;
  instructions?: string;
}

export const buildTranslationFormSchema = (messages: ValidationDictionary) =>
  yup.object({
    sourceLanguage: yup.string().required(messages.sourceRequired),
    targetLanguage: yup
      .string()
      .required(messages.targetRequired)
      .notOneOf([yup.ref('sourceLanguage')], messages.sameLanguage),
    sourceCode: yup
      .string()
      .required(messages.codeRequired)
      .min(6, messages.codeMin),
    instructions: yup.string().max(500, messages.instructionsMax).optional(),
  });
