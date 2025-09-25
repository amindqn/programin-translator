'use client';

import { useMemo, useState } from 'react';
import { History, Trash2 } from 'lucide-react';
import clsx from 'clsx';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useTranslationStore } from '@/hooks/use-translation-store';
import { PROGRAMMING_LANGUAGES } from '@/lib/constants/languages';

const formatter = new Intl.DateTimeFormat('fa-IR', {
  dateStyle: 'short',
  timeStyle: 'short',
});

export function TranslationHistory() {
  const { history, activeTranslation, setActiveTranslation, clearHistory } = useTranslationStore();
  const [searchTerm, setSearchTerm] = useState('');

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
      <Card className="border-none bg-surface-soft/60 shadow-inner shadow-black/30">
        <CardHeader className="text-right">
          <CardTitle className="flex items-center justify-end gap-2 text-right text-base">
            <History className="h-4 w-4 text-indigo-200" />
            <span>تاریخچه ترجمه</span>
          </CardTitle>
          <p className="text-sm text-muted">پس از اولین ترجمه، تاریخچه و جستجو اینجا نمایش داده می‌شود.</p>
        </CardHeader>
      </Card>
    );
  }

  return (
      <Card className="border-none bg-surface-soft/80 shadow-xl shadow-black/40">
          <CardHeader className="flex flex-col gap-3 text-right">
              <div className="flex items-center justify-between gap-2">
                  <CardTitle className="flex items-center gap-2 text-right text-base">
                      <History className="h-4 w-4 text-indigo-200" />
                      <span>تاریخچه ترجمه</span>
                  </CardTitle>
                  <Button
                      variant="ghost"
                      size="sm"
                      onClick={clearHistory}
                  >
                      <Trash2 className="h-4 w-4" />
                      <span>پاکسازی</span>
                  </Button>
              </div>
              <Input
                  placeholder="جستجو در میان تاریخچه..."
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
              />
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
              <ul className="flex max-h-[360px] flex-col gap-2 overflow-y-auto pr-3 text-right">
                  {filteredHistory.map((item) => {
                      const languageMeta = PROGRAMMING_LANGUAGES.find((language) => language.id === item.request.targetLanguage);
                      const isActive = item.id === activeTranslation?.id;
                      return (
                          <li key={item.id}>
                              <button
                                  type="button"
                                  className={clsx(
                                      "flex w-full flex-col gap-1 rounded-xl border border-transparent bg-surface-strong/60 px-4 py-3 text-right transition hover:border-indigo-400 hover:bg-surface-strong/80",
                                      isActive && "border-indigo-400 bg-surface-strong/90 text-foreground"
                                  )}
                                  onClick={() => setActiveTranslation(item.id)}
                              >
                                  <div className="flex items-center justify-between gap-2 text-xs text-muted">
                                      <span>{formatter.format(new Date(item.createdAt))}</span>
                                      <span>{languageMeta?.label ?? item.request.targetLanguage}</span>
                                  </div>
                                  <p className="overflow-hidden text-ellipsis whitespace-nowrap text-sm text-foreground/90">{item.translatedCode}</p>
                              </button>
                          </li>
                      );
                  })}
              </ul>
          </CardContent>
      </Card>
  );
}
