'use client';

import { useMemo, useState } from 'react';
import clsx from 'clsx';
import { History, Trash2 } from 'lucide-react';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useTranslationStore } from '@/hooks/use-translation-store';
import { PROGRAMMING_LANGUAGES } from '@/lib/constants/languages';
import { useLocale } from '@/lib/i18n/locale-context';

export function TranslationHistory() {
  const { history, activeTranslation, setActiveTranslation, clearHistory } = useTranslationStore();
  const { dictionary, direction, locale } = useLocale();
  const [searchTerm, setSearchTerm] = useState('');

  const formatter = useMemo(
    () =>
      new Intl.DateTimeFormat(locale === 'fa' ? 'fa-IR' : 'en-US', {
        dateStyle: 'short',
        timeStyle: 'short',
      }),
    [locale],
  );

  const isRtl = direction === 'rtl';
  const textAlignClass = isRtl ? 'text-end' : 'text-start';
  const flexDirectionClass = isRtl ? 'flex-row-reverse' : 'flex-row';

  const filteredHistory = useMemo(() => {
    if (!searchTerm.trim()) return history;
    const query = searchTerm.toLowerCase();
    return history.filter((item) =>
      item.translatedCode.toLowerCase().includes(query) ||
      item.request.sourceCode.toLowerCase().includes(query),
    );
  }, [history, searchTerm]);

  if (!history.length) {
    return (
      <Card dir={direction} className="border-none bg-surface-soft/60 shadow-inner shadow-black/30">
        <CardHeader className={clsx(textAlignClass)}>
          <CardTitle className={clsx('flex items-center gap-2 text-base', flexDirectionClass, textAlignClass)}>
            <History className="h-4 w-4 text-emerald-200" />
            <span>{dictionary.history.title}</span>
          </CardTitle>
          <p className="text-sm text-muted/80">{dictionary.history.emptyDescription}</p>
        </CardHeader>
      </Card>
    );
  }

  return (
    <Card dir={direction} className="border-none bg-surface-soft/80 shadow-2xl shadow-black/40">
      <CardHeader className={clsx('flex flex-col gap-3', textAlignClass)}>
        <div className={clsx('flex items-center gap-2 justify-between', flexDirectionClass)}>
          <CardTitle className={clsx('flex items-center gap-2 text-base', flexDirectionClass, textAlignClass)}>
            <History className="h-4 w-4 text-emerald-200" />
            <span>{dictionary.history.title}</span>
          </CardTitle>
          <Button
            variant="ghost"
            size="sm"
            onClick={clearHistory}
            className={clsx(isRtl && 'flex-row-reverse')}
          >
            <Trash2 className="h-4 w-4" />
            <span>{dictionary.history.clearAction}</span>
          </Button>
        </div>
        <Input
          placeholder={dictionary.history.searchPlaceholder}
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          className={clsx(textAlignClass)}
        />
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <ul
          className={clsx(
            'flex max-h-[360px] flex-col gap-2 overflow-y-auto text-sm',
            isRtl ? 'pr-3 text-end' : 'pl-3 text-start',
          )}
        >
          {filteredHistory.map((item) => {
            const languageMeta = PROGRAMMING_LANGUAGES.find(
              (language) => language.id === item.request.targetLanguage,
            );
            const isActive = item.id === activeTranslation?.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  className={clsx(
                    'flex w-full flex-col gap-2 rounded-xl border border-transparent bg-surface-strong/60 px-4 py-3 transition hover:border-emerald-400/70 hover:bg-surface-strong/80',
                    isRtl ? 'items-end text-end' : 'items-start text-start',
                    isActive && 'border-emerald-400 bg-surface-strong/90 text-foreground',
                  )}
                  onClick={() => setActiveTranslation(item.id)}
                >
                  <div
                    className={clsx(
                      'flex w-full items-center justify-between text-xs text-muted/80',
                      flexDirectionClass,
                    )}
                  >
                    <span>{formatter.format(new Date(item.createdAt))}</span>
                    <span>{languageMeta?.label ?? item.request.targetLanguage}</span>
                  </div>
                  <p className="overflow-hidden text-ellipsis whitespace-nowrap text-foreground/90">
                    {item.translatedCode}
                  </p>
                </button>
              </li>
            );
          })}
        </ul>
      </CardContent>
    </Card>
  );
}
