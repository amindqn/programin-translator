'use client';

import dynamic from 'next/dynamic';
import { useCallback, useMemo } from 'react';
import type { editor } from 'monaco-editor';
import { PROGRAMMING_LANGUAGES } from '@/lib/constants/languages';
import { LanguageSlug } from '@/lib/types/translator';

const MonacoEditor = dynamic(() => import('@monaco-editor/react'), {
  ssr: false,
});

export interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  language: LanguageSlug;
  placeholder?: string;
  readOnly?: boolean;
  height?: number;
}

const DEFAULT_OPTIONS: editor.IStandaloneEditorConstructionOptions = {
  minimap: { enabled: false },
  scrollBeyondLastLine: false,
  fontSize: 14,
  roundedSelection: true,
  automaticLayout: true,
  tabSize: 2,
  wordWrap: 'on',
  renderWhitespace: 'selection',
  dragAndDrop: true,
  cursorSmoothCaretAnimation: 'on',
  smoothScrolling: true,
};

export function CodeEditor({
  value,
  onChange,
  language,
  placeholder,
  readOnly = false,
  height = 320,
}: CodeEditorProps) {
  const resolvedLanguage = useMemo(() => {
    const match = PROGRAMMING_LANGUAGES.find((item) => item.id === language);
    if (!match) return 'plaintext';
    return match.monacoLanguage ?? 'plaintext';
  }, [language]);

  const handleChange = useCallback(
    (nextValue?: string) => {
      onChange(nextValue ?? '');
    },
    [onChange],
  );

  return (
    <div
      dir="ltr"
      className="overflow-hidden rounded-2xl border border-border bg-surface-strong/70 shadow-inner shadow-black/30"
    >
      <MonacoEditor
        height={height}
        value={value}
        language={resolvedLanguage}
        onChange={handleChange}
        theme="vs-dark"
        options={{
          ...DEFAULT_OPTIONS,
          readOnly,
          ariaLabel: placeholder,
        }}
      />
    </div>
  );
}
