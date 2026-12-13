import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { content } from './data'

const KEY = 'lc-lang'
const LangContext = createContext(null)

// Idioma do site: português (Brasil) por padrão, com preferência salva no navegador
export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      const saved = localStorage.getItem(KEY)
      if (saved === 'pt' || saved === 'en') return saved
    } catch {}
    return 'pt'
  })

  const setLang = useCallback((next) => {
    if (next === 'pt' || next === 'en') setLangState(next)
  }, [])

  useEffect(() => {
    const copy = content[lang]
    try { localStorage.setItem(KEY, lang) } catch {}
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en'
    document.title = copy.meta.title

    const description = document.querySelector('meta[name="description"]')
    if (description) description.setAttribute('content', copy.meta.description)

    const ogTitle = document.querySelector('meta[property="og:title"]')
    if (ogTitle) ogTitle.setAttribute('content', copy.meta.title)

    const ogDescription = document.querySelector('meta[property="og:description"]')
    if (ogDescription) ogDescription.setAttribute('content', copy.meta.description)
  }, [lang])

  const value = useMemo(() => ({ lang, setLang, c: content[lang] }), [lang, setLang])

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export function useI18n() {
  const context = useContext(LangContext)
  if (!context) throw new Error('useI18n precisa estar dentro de LanguageProvider')
  return context
}
