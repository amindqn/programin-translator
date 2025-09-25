# Programin Translator

Programin Translator is a front-end only, AI-assisted code translation tool built with Next.js 15 and React 19. It uses the Groq API to convert snippets across multiple programming languages and stores recent translations locally for quick reference.

## Key Features
- Translate between Python, TypeScript, JavaScript, C, C++, C#, Go, Rust, Julia, Kotlin, Swift, and more
- Monaco Editor integration for syntax highlighting and a professional editing experience
- React Query for requests to the AI service and Zustand for history/preferences persistence
- React Hook Form + Yup validation with locale-aware UI copy
- Modern Tailwind CSS 4 surface design with responsive layout and light motion
- Bilingual interface (English/Farsi) with automatic RTL alignment and IBM Plex fonts

## Getting Started

### Prerequisites
- Node.js 18+
- A Groq account to obtain an API key (https://console.groq.com/)

### Install dependencies
```bash
npm install
```

### Environment setup
Create a `.env.local` file in the project root (or `.env` for local development) with the following variables:

```bash
NEXT_PUBLIC_GROQ_API_KEY=gsk_your_access_token
NEXT_PUBLIC_GROQ_MODEL=llama-3.1-70b-versatile   # optional, defaults to this value
NEXT_PUBLIC_GROQ_API_BASE_URL=https://api.groq.com/openai/v1  # optional
```

> ⚠️ Because there is no backend proxy, the Groq API key is used directly in the browser. For production deployments, set up a secure server-side proxy or protected API Route to avoid exposing secrets.

### Run the development server
```bash
npm run dev
```
Open http://localhost:3000 to see the app.

## Project Structure
```
app/
  layout.tsx          # Root layout, fonts, providers
  page.tsx            # Home page composition
  providers.tsx       # QueryClientProvider + Toaster
components/
  layout/             # Shell, header, footer, language switcher
  translator/         # Form, output, history modules
  ui/                 # Primitives (Button, Card, Input, etc.)
hooks/
  use-translation-store.ts  # Zustand store with persistence
lib/
  constants/          # Supported languages metadata
  i18n/               # Locale dictionaries and provider
  services/           # Groq translator client
  types/              # Domain types for translations
  utils/              # Prompt builder, validation, helpers
```

## Implementation Notes
- **SOLID**: Responsibilities are isolated (service class, state store, UI primitives)
- **OOP**: `GroqTranslator` implements the `TranslatorClient` contract
- **Best Practices**: Mutation-level error handling, toast feedback, persistent history, and Monaco editor for accurate syntax rendering

## Customization
- Add new languages by extending `lib/constants/languages.ts`
- Add new UI locales via `lib/i18n/dictionaries.ts`
- Change the default Groq model by editing `NEXT_PUBLIC_GROQ_MODEL`
- Adjust theme styles in `app/globals.css`

## Useful Scripts
```bash
npm run dev     # Start development server (Turbopack)
npm run build   # Production build
npm run start   # Start production server
npm run lint    # Run ESLint
```

## License
This project is provided for educational/product exploration purposes. Review the license and usage limits of the Groq model you plan to use before any commercial deployment.
