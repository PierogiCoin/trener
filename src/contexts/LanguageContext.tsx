import { createContext, useContext, ReactNode, useState, useEffect } from 'react'
import { Language, getTranslation } from '@/lib/i18n'
import { useKV } from '@github/spark/hooks'

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageKV] = useKV<Language>('user-language', 'pl')
  const [isReady, setIsReady] = useState(false)
  
  const currentLanguage: Language = language || 'pl'
  
  useEffect(() => {
    setIsReady(true)
  }, [])
  
  const t = (key: string): string => {
    return getTranslation(currentLanguage, key)
  }

  const setLanguage = (lang: Language) => {
    setLanguageKV(lang)
  }

  if (!isReady) {
    return null
  }

  return (
    <LanguageContext.Provider value={{ language: currentLanguage, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
