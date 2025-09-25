'use client';

import clsx from 'clsx';
import { Sparkles } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { useLocale } from '@/lib/i18n/locale-context';

export function TranslatorHero() {
  const { dictionary, direction } = useLocale();
  const hero = dictionary.hero;
  const alignment = direction === 'rtl' ? 'items-end text-end' : 'items-start text-start';
  const rowAlignment = direction === 'rtl' ? 'flex-row-reverse justify-end' : 'flex-row justify-start';

  return (
    <section
      dir={direction}
      className={clsx(
        'flex flex-col gap-6 rounded-3xl border border-border/40 bg-surface-strong/40 px-6 py-8 shadow-2xl shadow-black/30 backdrop-blur-lg transition-all',
        alignment,
      )}
    >
      <div className={clsx('flex items-center gap-2 text-xs text-muted', rowAlignment)}>
        <Sparkles className="h-4 w-4 text-emerald-300" />
        <span>{hero.tagline}</span>
      </div>
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl">
          {hero.title}
        </h1>
        <p className="text-base text-muted sm:text-lg">{hero.description}</p>
        <div className={clsx('flex flex-wrap items-center gap-3', direction === 'rtl' ? 'justify-end' : 'justify-start')}>
          {hero.badges.map((badge) => (
            <Badge key={badge}>{badge}</Badge>
          ))}
        </div>
      </div>
    </section>
  );
}
