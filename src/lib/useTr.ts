'use client';

import { useLanguage } from './LanguageContext';
import { hiPhrases } from '@/data/translations/hiPhrases';

// Translates names that come from the exam data. Unknown text stays as written.
export function useTr() {
  const { locale } = useLanguage();
  return (text: string): string => (locale === 'hi' ? (hiPhrases[text] ?? text) : text);
}
