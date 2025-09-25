'use client';

import { useCallback, useEffect, useMemo } from 'react';
import clsx from 'clsx';
import { Resolver, SubmitHandler, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { ArrowLeftRight, History, Sparkles } from 'lucide-react';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { PROGRAMMING_LANGUAGES } from '@/lib/constants/languages';
import { translatorClient } from '@/lib/services/translator';
import { LanguageSlug, TranslationJobInput, TranslatorError } from '@/lib/types/translator';
import { buildTranslationFormSchema, TranslationFormSchema } from '@/lib/utils/validation';
import { useTranslationStore } from '@/hooks/use-translation-store';
import { CodeEditor } from './code-editor';
import { useLocale } from '@/lib/i18n/locale-context';

const sampleCodes = PROGRAMMING_LANGUAGES.filter((language) => language.sampleSnippet);

const replaceLanguageToken = (template: string, language: string) =>
  template.replace('{language}', language);

export function TranslationForm() {
  const { preferences, setPreferences, addTranslation } = useTranslationStore();
  const { dictionary, direction } = useLocale();
  const formCopy = dictionary.form;
  const validationSchema = useMemo(
    () => buildTranslationFormSchema(dictionary.validation),
    [dictionary.validation],
  );

  const resolver = useMemo<Resolver<TranslationFormSchema>>(
    () => yupResolver(validationSchema) as Resolver<TranslationFormSchema>,
    [validationSchema],
  );

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isValid },
  } = useForm<TranslationFormSchema>({
    defaultValues: {
      sourceLanguage: preferences.sourceLanguage,
      targetLanguage: preferences.targetLanguage,
      sourceCode: '',
      instructions: preferences.instructions ?? '',
    } satisfies TranslationFormSchema,
    resolver,
    mode: 'onChange',
  });

  const sourceLanguage = watch('sourceLanguage') as LanguageSlug;
  const targetLanguage = watch('targetLanguage') as Exclude<LanguageSlug, 'auto'>;
  const sourceCode = watch('sourceCode');

  useEffect(() => {
    setPreferences({
      sourceLanguage,
      targetLanguage,
    });
  }, [setPreferences, sourceLanguage, targetLanguage]);

  const mutation = useMutation({
    mutationFn: async (payload: TranslationJobInput) => translatorClient.translate(payload),
    onSuccess: (result) => {
      addTranslation(result);
      toast.success(dictionary.toasts.translationSuccess);
    },
    onError: (error: unknown) => {
      let message = dictionary.toasts.translationErrorGeneric;

      if (error instanceof TranslatorError) {
        if (error.code === 'EMPTY_CODE') message = dictionary.errors.emptyCode;
        if (error.code === 'MISSING_API_KEY') message = dictionary.errors.missingApiKey;
        if (error.code === 'MISSING_RESPONSE') message = dictionary.errors.missingResponse;
        if (error.code === 'REMOTE_ERROR') {
          message = dictionary.errors.remoteError.replace('{message}', error.message ?? '');
        }
      } else if (typeof error === 'string') {
        message = error;
      } else if (error instanceof Error && error.message) {
        message = error.message;
      }

      toast.error(message.trim());
    },
  });

  const onSubmit = useCallback<SubmitHandler<TranslationFormSchema>>(
    (values) => {
      setPreferences({ instructions: values.instructions ?? '' });

      mutation.mutate({
        sourceLanguage: values.sourceLanguage,
        targetLanguage: values.targetLanguage,
        sourceCode: values.sourceCode,
        instructions: values.instructions,
      });
    },
    [mutation, setPreferences],
  );

  const handleSwapLanguages = useCallback(() => {
    setValue('sourceLanguage', targetLanguage);
    setValue('targetLanguage', sourceLanguage === 'auto' ? 'typescript' : sourceLanguage);
  }, [sourceLanguage, targetLanguage, setValue]);

  const handleUseSampleCode = useCallback(
    (languageId: string) => {
      const sample = sampleCodes.find((item) => item.id === languageId);
      if (!sample?.sampleSnippet) return;
      setValue('sourceLanguage', sample.id);
      setValue('sourceCode', sample.sampleSnippet, { shouldValidate: true, shouldDirty: true });
      toast.info(replaceLanguageToken(dictionary.toasts.sampleLoaded, sample.label));
    },
    [dictionary.toasts.sampleLoaded, setValue],
  );

  const isRtl = direction === 'rtl';
  const textAlignClass = isRtl ? 'text-end' : 'text-start';
  const flexDirectionClass = isRtl ? 'flex-row-reverse' : 'flex-row';
  const justifyStartClass = isRtl ? 'justify-end' : 'justify-start';
  const alignItemsClass = isRtl ? 'items-end' : 'items-start';

  return (
    <Card dir={direction} className="border-none bg-surface-soft/80 shadow-2xl shadow-black/30">
      <CardHeader
        className={clsx('items-stretch gap-3 text-sm', textAlignClass)}
      >
        <CardTitle
          className={clsx(
            'flex flex-col gap-2 text-foreground',
            alignItemsClass,
            textAlignClass,
          )}
        >
          <span className="text-sm font-medium text-emerald-200">{formCopy.badge}</span>
          <span className="text-2xl font-semibold sm:text-3xl">{formCopy.title}</span>
        </CardTitle>
        <div
          className={clsx('flex items-center gap-2 text-xs text-muted', flexDirectionClass, textAlignClass, justifyStartClass)}
        >
          <Sparkles className="h-3.5 w-3.5 text-emerald-300" />
          <span>{formCopy.description}</span>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-8">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div className="flex flex-col gap-3">
            <label
              className={clsx('flex flex-col gap-1 text-sm font-medium text-foreground', alignItemsClass, textAlignClass)}
            >
              {formCopy.sourceLabel}
              <Select
                dir={direction}
                className={clsx('appearance-none', textAlignClass)}
                defaultValue={preferences.sourceLanguage}
                {...register('sourceLanguage')}
              >
                {PROGRAMMING_LANGUAGES.map((language) => (
                  <option key={language.id} value={language.id}>
                    {language.label}
                  </option>
                ))}
              </Select>
              {errors.sourceLanguage && (
                <span className="text-xs text-red-400">{errors.sourceLanguage.message}</span>
              )}
            </label>
          </div>
          <div className="flex flex-col gap-3">
            <label
              className={clsx('flex flex-col gap-1 text-sm font-medium text-foreground', alignItemsClass, textAlignClass)}
            >
              {formCopy.targetLabel}
              <Select
                dir={direction}
                className={clsx('appearance-none', textAlignClass)}
                defaultValue={preferences.targetLanguage}
                {...register('targetLanguage')}
              >
                {PROGRAMMING_LANGUAGES.filter((language) => language.id !== 'auto').map((language) => (
                  <option key={language.id} value={language.id}>
                    {language.label}
                  </option>
                ))}
              </Select>
              {errors.targetLanguage && (
                <span className="text-xs text-red-400">{errors.targetLanguage.message}</span>
              )}
            </label>
          </div>
        </div>

        <div
          className={clsx(
            'flex flex-wrap items-center justify-between gap-3 text-xs text-muted',
            textAlignClass,
            flexDirectionClass,
          )}
        >
          <div
            className={clsx('flex flex-wrap items-center gap-2', flexDirectionClass, justifyStartClass)}
          >
            <History className="h-4 w-4 text-emerald-300" />
            <span>{formCopy.historyHint}</span>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleSwapLanguages}
            title={formCopy.swapButton}
            className={clsx(isRtl && 'flex-row-reverse')}
          >
            <ArrowLeftRight className="h-4 w-4" />
            <span>{formCopy.swapButton}</span>
          </Button>
        </div>

        <div className="flex flex-col gap-3">
          <span className={clsx('text-sm font-medium text-foreground', textAlignClass)}>
            {formCopy.codeLabel}
          </span>
          <CodeEditor
            value={sourceCode}
            language={sourceLanguage as LanguageSlug}
            onChange={(value) => setValue('sourceCode', value, { shouldValidate: true, shouldDirty: true })}
            placeholder={formCopy.codePlaceholder}
          />
          {errors.sourceCode && (
            <span className="text-xs text-red-400">{errors.sourceCode.message}</span>
          )}
        </div>

        <div className="flex flex-col gap-3">
          <label
            className={clsx('flex flex-col gap-1 text-sm font-medium text-foreground', alignItemsClass, textAlignClass)}
          >
            {formCopy.instructionsLabel}
            <Textarea
              rows={4}
              placeholder={formCopy.instructionsPlaceholder}
              className={clsx(textAlignClass)}
              {...register('instructions')}
            />
            {errors.instructions && (
              <span className="text-xs text-red-400">{errors.instructions.message}</span>
            )}
          </label>
        </div>

        <div className="flex flex-col gap-3">
          <span className={clsx('text-sm font-medium text-foreground', textAlignClass)}>
            {formCopy.samplesLabel}
          </span>
          <div
            className={clsx(
              'flex flex-wrap gap-2',
              justifyStartClass,
            )}
          >
            {sampleCodes.map((language) => (
              <Button
                key={language.id}
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => handleUseSampleCode(language.id)}
                className={clsx(isRtl && 'flex-row-reverse')}
              >
                {language.label}
              </Button>
            ))}
          </div>
        </div>

        <Button
          type="button"
          onClick={handleSubmit(onSubmit)}
          loading={mutation.isPending}
          disabled={!isValid || mutation.isPending}
          className={clsx('justify-center text-base', isRtl && 'flex-row-reverse')}
        >
          {formCopy.submitButton}
        </Button>
      </CardContent>
    </Card>
  );
}
