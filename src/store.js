import { useCallback, useEffect, useState } from 'react'

// localStorage-backed state that stays in sync across components and tabs
const EVT = 'dd-store'
const read = (k, d) => {
  try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v) } catch { return d }
}

export function useStored(key, init) {
  const [val, setVal] = useState(() => read(key, init))
  useEffect(() => {
    const on = (e) => { if (!e.detail || e.detail === key) setVal(read(key, init)) }
    const onStorage = (e) => { if (e.key === key) setVal(read(key, init)) }
    window.addEventListener(EVT, on)
    window.addEventListener('storage', onStorage)
    return () => { window.removeEventListener(EVT, on); window.removeEventListener('storage', onStorage) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])
  const set = useCallback((next) => {
    setVal((prev) => {
      const v = typeof next === 'function' ? next(prev) : next
      try { localStorage.setItem(key, JSON.stringify(v)) } catch { /* storage unavailable */ }
      queueMicrotask(() => window.dispatchEvent(new CustomEvent(EVT, { detail: key })))
      return v
    })
  }, [key])
  return [val, set]
}

// keys
export const K = { lessons: 'dd-lessons', quiz: 'dd-quiz-best', cards: 'dd-cards', watched: 'dd-watch', lang: 'dd-lang', incursions: 'dd-incursions' }
