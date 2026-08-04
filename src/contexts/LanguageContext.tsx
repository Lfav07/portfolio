import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'
import type { Language, Translations } from '../locales/types'
import { ptBR } from '../locales/pt-BR'
import { enUS } from '../locales/en-US'

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: Translations
}

const translations: Record<Language, Translations> = {
  'pt-BR': ptBR,
  'en-US': enUS,
}

const STORAGE_KEY = 'portfolio-lang'
const DEFAULT_LANGUAGE: Language = 'pt-BR'

function getInitialLanguage(): Language {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === 'pt-BR' || stored === 'en-US') {
      return stored
    }
  } catch {
    // localStorage not available
  }
  return DEFAULT_LANGUAGE
}

const LanguageContext = createContext<LanguageContextType | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage)

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // localStorage not available
    }
  }

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  const value: LanguageContextType = {
    language,
    setLanguage,
    t: translations[language],
  }

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
