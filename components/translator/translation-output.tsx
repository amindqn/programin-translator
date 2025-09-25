'use client';

import { useMemo, useState } from 'react';
import clsx from 'clsx';
import { Clipboard, ClipboardCheck, Download, Languages } from 'lucide-react';
import { toast } from 'sonner';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useTranslationStore } from '@/hooks/use-translation-store';
import { PROGRAMMING_LANGUAGES } from '@/lib/constants/languages';
import { useLocale } from '@/lib/i18n/locale-context';
import { CodeEditor } from './code-editor';

const noop: (value: string) => void = () => {};

export function TranslationOutput() {
  const { activeTranslation } = useTranslationStore();
  const { dictionary, direction, locale } = useLocale();
  const [copied, setCopied] = useState(false);

  const formatter = useMemo(
    () =>
      new Intl.DateTimeFormat(locale === 'fa' ? 'fa-IR' : 'en-US', {
        dateStyle: 'short',
        timeStyle: 'short',
      }),
    [locale],
  );

  const isRtl = direction === 'rtl';
  const justifyClass = isRtl ? 'justify-end' : 'justify-start';

  const targetLanguageMeta = useMemo(() => {
    if (!activeTranslation) return undefined;
    return PROGRAMMING_LANGUAGES.find((item) => item.id === activeTranslation.request.targetLanguage);
  }, [activeTranslation]);

  const handleCopy = async () => {
    if (!activeTranslation) return;
    if (!navigator?.clipboard) {
      toast.error(dictionary.toasts.copyUnavailable);
      return;
    }

    await navigator.clipboard.writeText(activeTranslation.translatedCode);
    setCopied(true);
    toast.success(dictionary.toasts.copySuccess);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (!activeTranslation) return;
    const blob = new Blob([activeTranslation.translatedCode], { type: 'text/plain;charset=utf-8' });
    const link = document.createElement('a');
    const extension = targetLanguageMeta?.id === 'typescript' ? 'ts' : targetLanguageMeta?.id ?? 'txt';
    const objectUrl = URL.createObjectURL(blob);
    link.href = objectUrl;
    link.download = `translated-code.${extension.replace('javascript', 'js')}`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(objectUrl);
    toast.info(dictionary.toasts.downloadSuccess);
  };

  if (!activeTranslation) {
    return (
      <Card dir={direction} className="border-none bg-surface-soft/40 p-10 shadow-inner shadow-black/30">
        <div
          className={clsx(
            'flex flex-col gap-4 text-muted',
            isRtl ? 'items-end text-end' : 'items-center text-center',
          )}
        >
          <Languages className="h-12 w-12 text-emerald-300" />
          <div className="flex flex-col gap-1">
            <h3 className="text-lg font-semibold text-foreground/80">{dictionary.output.emptyTitle}</h3>
            <p className="text-sm text-muted/90">{dictionary.output.emptyDescription}</p>
          </div>
        </div>
      </Card>
    );
  }

  const subtitle = dictionary.output.subtitle.replace(
    '{language}',
    targetLanguageMeta?.label ?? activeTranslation.request.targetLanguage,
  );

  return (
    <Card dir={direction} className="border-none bg-surface-soft/80 shadow-2xl shadow-black/40">
      <CardHeader
        className={clsx(
          'flex flex-col gap-4',
          isRtl ? 'items-end text-end' : 'items-start text-start',
        )}
      >
        <CardTitle
          className={clsx(
            'flex flex-col gap-1 text-foreground',
            isRtl ? 'items-end text-end' : 'items-start text-start',
          )}
        >
          <span className="text-xs uppercase tracking-[0.3em] text-emerald-200">{subtitle}</span>
          <span className="text-2xl font-semibold lg:text-3xl">{dictionary.output.title}</span>
        </CardTitle>
        <div
          className={clsx(
            'flex flex-wrap gap-3 text-xs text-muted/80',
            justifyClass,
          )}
        >
          <span>
            {dictionary.output.modelLabel}:{' '}
            <strong className="text-foreground/90">{activeTranslation.model}</strong>
          </span>
          <span>
            {dictionary.output.timeLabel}:{' '}
            <strong className="text-foreground/90">
              {formatter.format(new Date(activeTranslation.createdAt))}
            </strong>
          </span>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-6">
        <CodeEditor
          value={activeTranslation.translatedCode}
          language={activeTranslation.request.targetLanguage}
          onChange={noop}
          readOnly
          height={360}
        />
        <div
          className={clsx(
            'flex flex-wrap gap-3',
            justifyClass,
          )}
        >
          <Button variant="secondary" onClick={handleDownload} className={clsx(isRtl && 'flex-row-reverse')}>
            <Download className="h-4 w-4" />
            <span>{dictionary.output.download}</span>
          </Button>
          <Button variant="primary" onClick={handleCopy} className={clsx(isRtl && 'flex-row-reverse')}>
            {copied ? <ClipboardCheck className="h-4 w-4" /> : <Clipboard className="h-4 w-4" />}
            <span>{copied ? dictionary.output.copied : dictionary.output.copy}</span>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
