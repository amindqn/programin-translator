# Programin Translator

ترنسلیتور حرفه‌ای کد که با Next.js 15 و React 19 توسعه داده شده و امکان تبدیل هوشمند کد بین زبان‌های مختلف برنامه‌نویسی را تنها با رابط کاربری فرانت‌اند فراهم می‌کند. این پروژه از API هوش مصنوعی Groq استفاده می‌کند و تاریخچه ترجمه‌ها را در مرورگر نگه می‌دارد.

## امکانات کلیدی
- پشتیبانی از زبان‌هایی مانند Python، TypeScript، JavaScript، C، C++، C#، Go، Rust، Julia، Kotlin، Swift و ...
- استفاده از Monaco Editor برای تجربه ویرایشگر حرفه‌ای با تشخیص سینتکس
- مدیریت وضعیت ترکیبی با React Query (برای درخواست‌های AI) و Zustand (برای تاریخچه و تنظیمات)
- فرم هوشمند با React Hook Form و Yup برای اعتبارسنجی و دستورالعمل‌های سفارشی
- رابط کاربری مدرن با Tailwind CSS 4، تم تاریک، و انیمیشن‌های ملایم
- ذخیره‌سازی حداکثر ۲۰ ترجمه اخیر در localStorage و امکان جستجو و دانلود خروجی
- رابط کاربری دو زبانه (فارسی/English) با تشخیص راست‌به‌چپ و فونت‌های IBM Plex Sans / IBM Plex Sans Arabic

## شروع سریع

### پیش‌نیازها
- Node.js نسخه 18 یا جدیدتر
- حساب کاربری در [Groq](https://console.groq.com/) برای دریافت کلید API رایگان

### نصب وابستگی‌ها
```bash
npm install
```

### تنظیم متغیرهای محیطی
یک فایل `.env.local` در ریشه پروژه بسازید و مقادیر را طبق نمونه زیر تکمیل کنید:

```bash
NEXT_PUBLIC_GROQ_API_KEY=gsk_xxx_your_access_token
NEXT_PUBLIC_GROQ_MODEL=llama-3.1-70b-versatile              # اختیاری؛ مدل پیش‌فرض همین مقدار است
NEXT_PUBLIC_GROQ_API_BASE_URL=https://api.groq.com/openai/v1  # اختیاری
```

> ⚠️ به دلیل عدم وجود بک‌اند، کلید API در مرورگر مصرف می‌شود. برای محیط‌های production توصیه می‌شود از پراکسی امن یا API Route محافظت‌شده استفاده کنید.

### اجرای محیط توسعه
```bash
npm run dev
```
سپس برنامه را در آدرس [http://localhost:3000](http://localhost:3000) باز کنید.

## ساختار پروژه
```
app/
  layout.tsx          # تنظیمات ریشه، فونت‌ها و Providerهای سراسری
  page.tsx            # صفحه اصلی و ترکیب اجزا
  providers.tsx       # QueryClientProvider و اعلان‌ها
components/
  layout/             # شِل و ساختار صفحه
  translator/         # اجزای اصلی فرم، خروجی و تاریخچه ترجمه
  ui/                 # اجزای پایه مثل Button، Card، Input
hooks/
  use-translation-store.ts  # مدیریت Zustand با تاریخچه و ترجیحات
lib/
  constants/          # لیست زبان‌ها و متادیتا
  services/           # کلاینت ترجمه هوش مصنوعی
  types/              # تایپ‌های دامنه ترجمه
  utils/              # ساخت Prompt و اعتبارسنجی فرم
```

## الگوی پیاده‌سازی
- **SOLID**: ماژول‌ها بر یک مسئولیت متمرکز هستند (Service ترجمه، Store وضعیت، کامپوننت‌های UI جداگانه)
- **OOP**: پیاده‌سازی `GroqTranslator` به عنوان کلاس با Contract `TranslatorClient`
- **Best Practices**: مدیریت خطا در سطح Mutation، Toast برای فیدبک فوری، و ذخیره‌سازی ایمن تاریخچه

## شخصی‌سازی
- برای افزودن زبان جدید، یک آبجکت جدید به `lib/constants/languages.ts` اضافه کنید.
- برای افزودن زبان رابط جدید، محتوا را در `lib/i18n/dictionaries.ts` گسترش دهید.
- برای تغییر مدل AI، مقدار `NEXT_PUBLIC_GROQ_MODEL` را به مدل دلخواه در Groq تنظیم کنید.
- می‌توانید استایل‌ها و تم را در `app/globals.css` تغییر دهید.

## Script های مفید
```bash
npm run dev     # اجرای محیط توسعه با Turbopack
npm run build   # بیلد production
npm run start   # اجرای سرور production
npm run lint    # اجرای ESLint
```

## مجوز
این پروژه با هدف یادگیری و توسعه پروداکت آماده شده است. برای استفاده تجاری، لطفاً مدل هوش مصنوعی انتخابی خود را بررسی و قوانین آن را رعایت کنید.
