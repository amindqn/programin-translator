import { AppShell } from '@/components/layout/app-shell';
import { TranslationForm } from '@/components/translator/translation-form';
import { TranslatorHero } from '@/components/translator/hero';
import { TranslationHistory } from '@/components/translator/translation-history';
import { TranslationOutput } from '@/components/translator/translation-output';
import { AppFooter } from '@/components/layout/app-footer';

export default function Home() {
  return (
    <AppShell>
      <div className="flex flex-col gap-12">
        <TranslatorHero />
        <section className="grid grid-cols-1 gap-8 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <div className="flex flex-col gap-8">
            <TranslationForm />
            <TranslationHistory />
          </div>
          <TranslationOutput />
        </section>
        <AppFooter />
      </div>
    </AppShell>
  );
}
