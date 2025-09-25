'use client';

import { useMemo, useState } from 'react';
import { Clipboard, ClipboardCheck, Download, Languages } from 'lucide-react';
import { toast } from 'sonner';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useTranslationStore } from '@/hooks/use-translation-store';
import { PROGRAMMING_LANGUAGES } from '@/lib/constants/languages';
import { CodeEditor } from './code-editor';

const formatter = new Intl.DateTimeFormat('fa-IR', {
  dateStyle: 'short',
  timeStyle: 'short',
});

const noop: (value: string) => void = () => {};

export function TranslationOutput() {
  const { activeTranslation } = useTranslationStore();
  const [copied, setCopied] = useState(false);

  const targetLanguageMeta = useMemo(() => {
    if (!activeTranslation) return undefined;
    return PROGRAMMING_LANGUAGES.find((item) => item.id === activeTranslation.request.targetLanguage);
  }, [activeTranslation]);

  const handleCopy = async () => {
    if (!activeTranslation) return;
    if (!navigator?.clipboard) {
      toast.error('مرورگر امکان کپی خودکار را فراهم نکرده است.');
      return;
    }

    await navigator.clipboard.writeText(activeTranslation.translatedCode);
    setCopied(true);
    toast.success('کد خروجی در کلیپ‌بورد کپی شد.');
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
    toast.info('فایل خروجی دانلود شد.');
  };

  if (!activeTranslation) {
    return (
      <Card className="border-none bg-surface-soft/40 p-10 text-center text-muted shadow-inner shadow-black/30">
        <div className="flex flex-col items-center gap-3">
          <Languages className="h-10 w-10 text-indigo-300" />
          <p>هنوز ترجمه‌ای انجام نشده است. ابتدا کد خود را وارد کنید و زبان مقصد را انتخاب کنید.</p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="border-none bg-surface-soft/80 shadow-xl shadow-black/40">
      <CardHeader className="flex flex-col gap-4 text-right">
        <CardTitle className="flex flex-col items-end gap-1 text-right">
          <span className="text-xs uppercase tracking-[0.3em] text-indigo-200">
            {targetLanguageMeta?.label ?? activeTranslation.request.targetLanguage}
          </span>
          <span className="text-2xl font-semibold text-foreground">کد تبدیل شده آماده استفاده</span>
        </CardTitle>
        <div className="flex flex-wrap justify-end gap-3 text-xs text-muted">
          <span>
            مدل: <strong>{activeTranslation.model}</strong>
          </span>
          <span>
            زمان ترجمه: <strong>{formatter.format(new Date(activeTranslation.createdAt))}</strong>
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
        <div className="flex flex-wrap justify-end gap-3">
          <Button variant="secondary" onClick={handleDownload}>
            <Download className="h-4 w-4" />
            <span>دانلود خروجی</span>
          </Button>
          <Button variant="primary" onClick={handleCopy}>
            {copied ? <ClipboardCheck className="h-4 w-4" /> : <Clipboard className="h-4 w-4" />}
            <span>{copied ? 'کپی شد' : 'کپی کد'}</span>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
