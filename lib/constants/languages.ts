import { ProgrammingLanguage } from '@/lib/types/translator';

export const PROGRAMMING_LANGUAGES: ProgrammingLanguage[] = [
  {
    id: 'auto',
    label: 'تشخیص خودکار',
    description: 'بر اساس متن کد، زبان ورودی به صورت خودکار تشخیص داده می‌شود.',
  },
  {
    id: 'python',
    label: 'Python',
    description: 'خوانایی بالا، چندمنظوره و محبوب در یادگیری ماشین، وب و اسکریپت‌نویسی.',
    sampleSnippet: 'def greet(name: str) -> str:\n    return f"Hello, {name}!"',
    monacoLanguage: 'python',
  },
  {
    id: 'javascript',
    label: 'JavaScript',
    description: 'زبان پرکاربرد frontend و backend با اکوسیستم غنی.',
    sampleSnippet: 'export const greet = (name) => `Hello, ${name}!`;',
    monacoLanguage: 'javascript',
  },
  {
    id: 'typescript',
    label: 'TypeScript',
    description: 'JavaScript تایپ امن با قابلیت‌های OOP مدرن.',
    sampleSnippet: 'export const greet = (name: string): string => `Hello, ${name}!`;',
    monacoLanguage: 'typescript',
  },
  {
    id: 'c',
    label: 'C',
    description: 'زبان سیستمی سطح پایین با کنترل کامل روی حافظه.',
    sampleSnippet: '#include <stdio.h>\n\nvoid greet(const char *name) { printf("Hello, %s!\\n", name); }',
    monacoLanguage: 'c',
  },
  {
    id: 'cpp',
    label: 'C++',
    description: 'ترکیبی از قابلیت‌های سطح بالا و پایین، مناسب برای نرم‌افزارهای کارایی بالا.',
    sampleSnippet: '#include <iostream>\n\nstd::string greet(const std::string& name) {\n    return "Hello, " + name + "!";\n}',
    monacoLanguage: 'cpp',
  },
  {
    id: 'csharp',
    label: 'C#',
    description: '.NET زبان شی‌ءگرا با پشتیبانی از اپلیکیشن‌های دسکتاپ، وب و بازی.',
    sampleSnippet: 'public static string Greet(string name) => $"Hello, {name}!";',
    monacoLanguage: 'csharp',
  },
  {
    id: 'julia',
    label: 'Julia',
    description: 'زبان سطح بالا برای محاسبات علمی با کارایی نزدیک به C.',
    sampleSnippet: 'greet(name::AbstractString) = "Hello, $(name)!"',
    monacoLanguage: 'julia',
  },
  {
    id: 'java',
    label: 'Java',
    description: 'زبان مستحکم برای سیستم‌های بزرگ، اندروید و سرویس‌های سازمانی.',
    sampleSnippet: 'public class Greeter {\n    public static String greet(String name) {\n        return "Hello, " + name + "!";\n    }\n}',
    monacoLanguage: 'java',
  },
  {
    id: 'go',
    label: 'Go',
    description: 'زبان گوگل برای سیستم‌های مقیاس‌پذیر و همزمان.',
    sampleSnippet: 'package main\n\nfunc Greet(name string) string {\n    return "Hello, " + name + "!"\n}',
    monacoLanguage: 'go',
  },
  {
    id: 'rust',
    label: 'Rust',
    description: 'امنیت حافظه بدون GC، مناسب برای سیستم‌های حساس.',
    sampleSnippet: 'pub fn greet(name: &str) -> String { format!("Hello, {}!", name) }',
    monacoLanguage: 'rust',
  },
  {
    id: 'php',
    label: 'PHP',
    description: 'زبان سمت سرور برای وب با یادگیری آسان.',
    sampleSnippet: '<?php\nfunction greet(string $name): string { return "Hello, $name!"; }',
    monacoLanguage: 'php',
  },
  {
    id: 'ruby',
    label: 'Ruby',
    description: 'سینتکس ساده و مینیمال، مناسب برای توسعه سریع وب.',
    sampleSnippet: 'def greet(name)\n  "Hello, #{name}!"\nend',
    monacoLanguage: 'ruby',
  },
  {
    id: 'kotlin',
    label: 'Kotlin',
    description: 'زبان مدرن با سازگاری کامل با JVM و اندروید.',
    sampleSnippet: 'fun greet(name: String) = "Hello, $name!"',
    monacoLanguage: 'kotlin',
  },
  {
    id: 'swift',
    label: 'Swift',
    description: 'انتخاب اصلی برای توسعه iOS و macOS.',
    sampleSnippet: "func greet(_ name: String) -> String { \n    return \"Hello, \\\\(name)!\"\n}",
    monacoLanguage: 'swift',
  },
];

export const DEFAULT_SOURCE_LANGUAGE = PROGRAMMING_LANGUAGES[1];
export const DEFAULT_TARGET_LANGUAGE = PROGRAMMING_LANGUAGES[2];
