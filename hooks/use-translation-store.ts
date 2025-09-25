import { DEFAULT_SOURCE_LANGUAGE, DEFAULT_TARGET_LANGUAGE } from '@/lib/constants/languages';
import { LanguageSlug, TranslationResult } from '@/lib/types/translator';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface TranslatorPreferences {
  sourceLanguage: LanguageSlug;
  targetLanguage: Exclude<LanguageSlug, 'auto'>;
  instructions: string;
}

interface TranslationStoreState {
  preferences: TranslatorPreferences;
  history: TranslationResult[];
  activeTranslation?: TranslationResult;
  setPreferences: (partial: Partial<TranslatorPreferences>) => void;
  addTranslation: (translation: TranslationResult) => void;
  setActiveTranslation: (id: string) => void;
  clearHistory: () => void;
}

const STORAGE_KEY = 'programin-translator/state';

export const useTranslationStore = create<TranslationStoreState>()(
  persist(
    (set) => ({
      preferences: {
        sourceLanguage: DEFAULT_SOURCE_LANGUAGE.id,
        targetLanguage: DEFAULT_TARGET_LANGUAGE.id as Exclude<LanguageSlug, 'auto'>,
        instructions: '',
      },
      history: [],
      activeTranslation: undefined,
      setPreferences: (partial) =>
        set((state) => ({
          preferences: { ...state.preferences, ...partial },
        })),
      addTranslation: (translation) =>
        set((state) => ({
          history: [translation, ...state.history].slice(0, 20),
          activeTranslation: translation,
          preferences: {
            ...state.preferences,
            sourceLanguage: translation.request.sourceLanguage,
            targetLanguage: translation.request.targetLanguage,
          },
        })),
      setActiveTranslation: (id) =>
        set((state) => ({
          activeTranslation: state.history.find((item) => item.id === id),
        })),
      clearHistory: () => set({ history: [], activeTranslation: undefined }),
    }),
    {
      name: STORAGE_KEY,
      partialize: (state) => ({
        preferences: state.preferences,
        history: state.history.slice(0, 10),
      }),
    },
  ),
);
