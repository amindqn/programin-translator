'use client';

import { useCallback, useEffect } from 'react';
import { useForm } from 'react-hook-form';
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
import { TranslationJobInput } from '@/lib/types/translator';
import { translationFormSchema, TranslationFormSchema } from '@/lib/utils/validation';
import { useTranslationStore } from '@/hooks/use-translation-store';
import { CodeEditor } from './code-editor';

const sampleCodes = PROGRAMMING_LANGUAGES.filter((language) => language.sampleSnippet);

export function TranslationForm() {
  const { preferences, setPreferences, addTranslation } = useTranslationStore();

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
      instructions: preferences.instructions,
    },
    resolver: yupResolver(translationFormSchema),
    mode: 'onChange',
  });

  const sourceLanguage = watch('sourceLanguage');
  const targetLanguage = watch('targetLanguage');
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
      toast.success('ترجمه با موفقیت انجام شد.');
    },
    onError: (error: unknown) => {
      const message = error instanceof Error ? error.message : 'خطای ناشناخته رخ داد.';
      toast.error(message);
    },
  });

  const onSubmit = useCallback(
    (values: TranslationFormSchema) => {
      setPreferences({ instructions: values.instructions });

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
      toast.info(`نمونه کد ${sample.label} بارگذاری شد.`);
    },
    [setValue],
  );

  return (
    <Card className="border-none bg-surface-soft/80 shadow-xl shadow-black/30">
      <CardHeader className="items-end gap-3 text-right">
        <CardTitle className="flex flex-col items-end gap-2 text-right">
          <span className="text-sm font-medium text-indigo-200">فرم ترجمه هوشمند</span>
          <span className="text-2xl font-semibold">کد خود را وارد کنید و زبان مقصد را انتخاب کنید</span>
        </CardTitle>
        <div className="flex flex-wrap items-center justify-end gap-2 text-xs text-muted">
          <Sparkles className="h-3.5 w-3.5 text-indigo-300" />
          <span>کد خروجی بدون توضیحات اضافی ارائه می‌شود؛ آماده استفاده در پروژه.</span>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-8">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div className="flex flex-col gap-3 text-right">
            <label className="flex flex-col gap-1 text-sm font-medium text-foreground">
              زبان مبدا
              <Select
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
          <div className="flex flex-col gap-3 text-right">
            <label className="flex flex-col gap-1 text-sm font-medium text-foreground">
              زبان مقصد
              <Select defaultValue={preferences.targetLanguage} {...register('targetLanguage')}>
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

        <div className="flex flex-wrap items-center justify-between gap-3 text-right">
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
            <History className="h-4 w-4 text-indigo-300" />
            <span>تا ۲۰ ترجمه اخیر در مرورگر شما ذخیره می‌شود.</span>
          </div>
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleSwapLanguages}
              title="جایگزینی زبان مبدا و مقصد"
            >
              <ArrowLeftRight className="h-4 w-4" />
              <span>جایگزینی</span>
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-3 text-right">
          <span className="text-sm font-medium text-foreground">کد مبدا</span>
          <CodeEditor
            value={sourceCode}
            language={sourceLanguage}
            onChange={(value) => setValue('sourceCode', value, { shouldValidate: true, shouldDirty: true })}
            placeholder="کد خود را اینجا بنویسید یا پیست کنید"
          />
          {errors.sourceCode && (
            <span className="text-xs text-red-400">{errors.sourceCode.message}</span>
          )}
        </div>

        <div className="flex flex-col gap-3 text-right">
          <label className="flex flex-col gap-1 text-sm font-medium text-foreground">
            دستورالعمل اضافی (اختیاری)
            <Textarea
              rows={4}
              placeholder="مثلاً: از امکانات async/await استفاده کن، تست واحد هم اضافه کن یا کد را به معماری تابعی نزدیک کن."
              {...register('instructions')}
            />
            {errors.instructions && (
              <span className="text-xs text-red-400">{errors.instructions.message}</span>
            )}
          </label>
        </div>

        <div className="flex flex-col gap-3 text-right">
          <span className="text-sm font-medium text-foreground">نمونه کدهای آماده</span>
          <div className="flex flex-wrap justify-end gap-2">
            {sampleCodes.map((language) => (
              <Button
                key={language.id}
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => handleUseSampleCode(language.id)}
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
          className="justify-center"
        >
          تبدیل کد با هوش مصنوعی
        </Button>
      </CardContent>
    </Card>
  );
}
