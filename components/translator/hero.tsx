import { Badge } from '@/components/ui/badge';
import { Sparkles } from 'lucide-react';

export function TranslatorHero() {
  return (
    <section className="flex flex-col gap-6 text-right">
      <div className="flex items-center justify-end gap-2 text-xs text-muted">
        <Sparkles className="h-4 w-4 text-indigo-300" />
        <span>هوش مصنوعی اختصاصی برای تبدیل کد بین زبان‌های مختلف</span>
      </div>
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl">
          ترنسلیتور حرفه‌ای کد برای تیم‌های مهندسی توانا
        </h1>
        <p className="text-base text-muted sm:text-lg">
          به راحتی کد خود را میان زبان‌های محبوبی مثل Python، TypeScript، C#، Rust و ده‌ها زبان دیگر تبدیل کنید. با
          کنترل کامل روی سبک نوشتار، دستورالعمل‌های سفارشی و تاریخچه قابل جستجو.
        </p>
        <div className="flex flex-wrap items-center justify-end gap-3">
          <Badge>Next.js 15 + React 19</Badge>
          <Badge>React Query + Zustand</Badge>
          <Badge>Monaco Editor</Badge>
        </div>
      </div>
    </section>
  );
}
