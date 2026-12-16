import { createContext, useContext, useEffect } from 'react'
import en from './content/en.js'
import kn from './content/kn.js'
import te from './content/te.js'
import { useStored, K } from './store.js'

export const LANGS = [
  { id: 'en', label: 'EN' },
  { id: 'kn', label: 'ಕನ್ನಡ' },
  { id: 'te', label: 'తెలుగు' },
]
const PACKS = { en, kn, te }
const Ctx = createContext(null)

export function LangProvider({ children }) {
  const [lang, setLang] = useStored(K.lang, 'en')
  const id = PACKS[lang] ? lang : 'en'
  useEffect(() => { document.documentElement.lang = id }, [id])
  return <Ctx.Provider value={{ lang: id, setLang, t: PACKS[id] }}>{children}</Ctx.Provider>
}

export const useLang = () => useContext(Ctx)
