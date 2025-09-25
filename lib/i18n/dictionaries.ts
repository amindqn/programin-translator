export type AppLocale = 'fa' | 'en';

export type TextDirection = 'rtl' | 'ltr';
export type ScriptVariant = 'arabic' | 'latin';

interface HeroDictionary {
  tagline: string;
  title: string;
  description: string;
  badges: string[];
}

interface FormDictionary {
  badge: string;
  title: string;
  description: string;
  sourceLabel: string;
  targetLabel: string;
  swapButton: string;
  historyHint: string;
  codeLabel: string;
  codePlaceholder: string;
  instructionsLabel: string;
  instructionsPlaceholder: string;
  samplesLabel: string;
  submitButton: string;
}

interface HistoryDictionary {
  title: string;
  emptyDescription: string;
  searchPlaceholder: string;
  clearAction: string;
}

interface OutputDictionary {
  title: string;
  subtitle: string;
  modelLabel: string;
  timeLabel: string;
  emptyTitle: string;
  emptyDescription: string;
  download: string;
  copy: string;
  copied: string;
  copyUnavailable: string;
  downloadToast: string;
  copyToast: string;
}

interface ToastDictionary {
  translationSuccess: string;
  translationErrorGeneric: string;
  sampleLoaded: string;
  copySuccess: string;
  downloadSuccess: string;
  copyUnavailable: string;
}

interface ErrorDictionary {
  emptyCode: string;
  missingApiKey: string;
  missingResponse: string;
  remoteError: string;
}

export interface ValidationDictionary {
  sourceRequired: string;
  targetRequired: string;
  sameLanguage: string;
  codeRequired: string;
  codeMin: string;
  instructionsMax: string;
}

interface NavigationDictionary {
  productName: string;
  description: string;
  languageSwitcherLabel: string;
}

export interface LocaleDictionary {
  code: AppLocale;
  label: string;
  direction: TextDirection;
  script: ScriptVariant;
  hero: HeroDictionary;
  form: FormDictionary;
  history: HistoryDictionary;
  output: OutputDictionary;
  toasts: ToastDictionary;
  errors: ErrorDictionary;
  validation: ValidationDictionary;
  navigation: NavigationDictionary;
}

export const dictionaries: Record<AppLocale, LocaleDictionary> = {
  fa: {
    code: 'fa',
    label: 'فارسی',
    direction: 'rtl',
    script: 'arabic',
    navigation: {
      productName: 'Programin Translator',
      description: 'مبدل هوشمند کد بین زبان‌های برنامه‌نویسی',
      languageSwitcherLabel: 'زبان رابط کاربری',
    },
    hero: {
      tagline: 'موتور چندزبانه با هوش مصنوعی',
      title: 'ترنسلیتور حرفه‌ای کد برای تیم‌های مهندسی توانا',
      description:
        'به راحتی کد خود را بین زبان‌های محبوبی مثل Python، TypeScript، C#، Rust و ده‌ها گزینه دیگر تبدیل کنید؛ با کنترل کامل روی سبک نوشتار، دستورالعمل‌های سفارشی و تاریخچه قابل جستجو.',
      badges: ['Next.js 15 + React 19', 'React Query + Zustand', 'Monaco Editor'],
    },
    form: {
      badge: 'فرم ترجمه هوشمند',
      title: 'کد خود را وارد کنید و زبان مقصد را انتخاب کنید',
      description: 'کد خروجی بدون توضیحات اضافی ارائه می‌شود و آماده استفاده در پروژه است.',
      sourceLabel: 'زبان مبدا',
      targetLabel: 'زبان مقصد',
      swapButton: 'جایگزینی',
      historyHint: 'تا ۲۰ ترجمه اخیر در مرورگر شما ذخیره می‌شود.',
      codeLabel: 'کد مبدا',
      codePlaceholder: 'کد خود را اینجا بنویسید یا پیست کنید',
      instructionsLabel: 'دستورالعمل اضافی (اختیاری)',
      instructionsPlaceholder:
        'مثلاً: از امکانات async/await استفاده کن، تست واحد اضافه کن یا کد را به معماری تابعی نزدیک کن.',
      samplesLabel: 'نمونه کدهای آماده',
      submitButton: 'تبدیل کد با هوش مصنوعی',
    },
    history: {
      title: 'تاریخچه ترجمه',
      emptyDescription: 'پس از اولین ترجمه، تاریخچه و جستجو در این بخش نمایش داده می‌شود.',
      searchPlaceholder: 'جستجو در میان تاریخچه...',
      clearAction: 'پاکسازی',
    },
    output: {
      title: 'کد تبدیل شده آماده استفاده',
      subtitle: 'زبان مقصد: {language}',
      modelLabel: 'مدل',
      timeLabel: 'زمان ترجمه',
      emptyTitle: 'هنوز ترجمه‌ای انجام نشده است',
      emptyDescription: 'ابتدا کد خود را وارد کنید و زبان مقصد را انتخاب کنید تا نتیجه نمایش داده شود.',
      download: 'دانلود خروجی',
      copy: 'کپی کد',
      copied: 'کپی شد',
      copyUnavailable: 'مرورگر امکان کپی خودکار را فراهم نکرده است.',
      downloadToast: 'فایل خروجی دانلود شد.',
      copyToast: 'کد خروجی در کلیپ‌بورد کپی شد.',
    },
    toasts: {
      translationSuccess: 'ترجمه با موفقیت انجام شد.',
      translationErrorGeneric: 'خطای ناشناخته رخ داد.',
      sampleLoaded: 'نمونه کد {language} بارگذاری شد.',
      copySuccess: 'کد خروجی در کلیپ‌بورد کپی شد.',
      downloadSuccess: 'فایل خروجی دانلود شد.',
      copyUnavailable: 'مرورگر امکان کپی خودکار را فراهم نکرده است.',
    },
    errors: {
      emptyCode: 'کد ورودی نباید خالی باشد.',
      missingApiKey:
        'کلید API سرویس Groq تنظیم نشده است. مقدار NEXT_PUBLIC_GROQ_API_KEY را در محیط خود قرار دهید.',
      missingResponse: 'پاسخ معتبری از مدل دریافت نشد. لطفاً مجدداً تلاش کنید.',
      remoteError: 'درخواست ترجمه با خطا مواجه شد: {message}',
    },
    validation: {
      sourceRequired: 'زبان مبدا را انتخاب کنید.',
      targetRequired: 'زبان مقصد را انتخاب کنید.',
      sameLanguage: 'زبان مقصد باید با زبان مبدا متفاوت باشد.',
      codeRequired: 'کد مبدا را وارد کنید.',
      codeMin: 'حداقل ۶ کاراکتر کد وارد کنید.',
      instructionsMax: 'حداکثر ۵۰۰ کاراکتر توضیح می‌توان وارد کرد.',
    },
  },
  en: {
    code: 'en',
    label: 'English',
    direction: 'ltr',
    script: 'latin',
    navigation: {
      productName: 'Programin Translator',
      description: 'AI code conversion for modern engineering teams',
      languageSwitcherLabel: 'Interface language',
    },
    hero: {
      tagline: 'AI-powered polyglot engine',
      title: 'Professional code translator for ambitious teams',
      description:
        'Convert code across Python, TypeScript, C#, Rust, and dozens of other languages with ease. Guide the output with custom instructions, track your history, and keep the original intent intact.',
      badges: ['Next.js 15 + React 19', 'React Query + Zustand', 'Monaco Editor'],
    },
    form: {
      badge: 'Intelligent translation form',
      title: 'Paste your code and choose a target language',
      description: 'The output is clean, ready-to-use code—no extra explanations.',
      sourceLabel: 'Source language',
      targetLabel: 'Target language',
      swapButton: 'Swap',
      historyHint: 'Up to 20 recent translations are stored locally in your browser.',
      codeLabel: 'Source code',
      codePlaceholder: 'Paste or type your source code here',
      instructionsLabel: 'Additional instructions (optional)',
      instructionsPlaceholder:
        'e.g. prefer async/await, add unit tests, or refactor toward a functional style.',
      samplesLabel: 'Sample snippets',
      submitButton: 'Translate with AI',
    },
    history: {
      title: 'Translation history',
      emptyDescription: 'Your translation history will appear here after the first run.',
      searchPlaceholder: 'Search history...',
      clearAction: 'Clear',
    },
    output: {
      title: 'Ready-to-use translated code',
      subtitle: 'Target language: {language}',
      modelLabel: 'Model',
      timeLabel: 'Generated at',
      emptyTitle: 'No translation yet',
      emptyDescription: 'Enter your code and pick a target language to see the AI output.',
      download: 'Download output',
      copy: 'Copy code',
      copied: 'Copied',
      copyUnavailable: 'This browser does not allow automatic copying.',
      downloadToast: 'Download started.',
      copyToast: 'Output copied to clipboard.',
    },
    toasts: {
      translationSuccess: 'Translation completed successfully.',
      translationErrorGeneric: 'An unexpected error occurred.',
      sampleLoaded: 'Loaded {language} sample snippet.',
      copySuccess: 'Output copied to clipboard.',
      downloadSuccess: 'Download started.',
      copyUnavailable: 'Automatic copying is not supported in this browser.',
    },
    errors: {
      emptyCode: 'Source code cannot be empty.',
      missingApiKey: 'Groq API key is not configured. Please set NEXT_PUBLIC_GROQ_API_KEY in your environment.',
      missingResponse: 'No valid response was received from the model. Please try again.',
      remoteError: 'Translation request failed: {message}',
    },
    validation: {
      sourceRequired: 'Please select a source language.',
      targetRequired: 'Please select a target language.',
      sameLanguage: 'Source and target languages must differ.',
      codeRequired: 'Please provide source code.',
      codeMin: 'Enter at least 6 characters of code.',
      instructionsMax: 'Additional instructions can be up to 500 characters.',
    },
  },
};

export const supportedLocales = Object.values(dictionaries).map((dict) => ({
  code: dict.code,
  label: dict.label,
  direction: dict.direction,
}));
