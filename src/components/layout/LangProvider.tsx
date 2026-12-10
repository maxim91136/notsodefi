'use client';

import { createContext, useContext } from 'react';
import type { Lang } from '@/lib/i18n';

const LangContext = createContext<Lang>('en');

/** Gibt Client-Komponenten die Sprache der Seite (en oder de). */
export function LangProvider({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>;
}

export function useLang(): Lang {
  return useContext(LangContext);
}
