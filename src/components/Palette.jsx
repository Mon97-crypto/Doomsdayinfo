import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLang } from '../i18n.jsx'
import { CHARACTERS, TEAMS } from '../data.js'

// ⌘K / Ctrl+K / "/" command palette: jump to any page, lesson, character or glossary term.
export default function Palette() {
  const { t } = useLang()
  const nav = useNavigate()
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const [i, setI] = useState(0)
  const input = useRef(null)

  useEffect(() => {
    const k = (e) => {
      const typing = /INPUT|TEXTAREA/.test(document.activeElement?.tagName)
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing)) { e.preventDefault(); setOpen((o) => !o) }
      if (e.key === 'Escape') setOpen(false)
    }
    const ev = () => setOpen(true)
    window.addEventListener('keydown', k)
    window.addEventListener('dd-palette', ev)
    return () => { window.removeEventListener('keydown', k); window.removeEventListener('dd-palette', ev) }
  }, [])
  useEffect(() => { if (open) { setQ(''); setI(0); setTimeout(() => input.current?.focus(), 30) } }, [open])

  const items = useMemo(() => [
    ...Object.entries(t.ui.nav).map(([k, label]) => ({ k: 'p' + k, icon: '↗', label, sub: '', go: () => nav(k === 'home' ? '/' : `/${k}`) })),
    ...t.lessons.map((l, n) => ({ k: 'l' + n, icon: String(n + 1), label: l.title, sub: t.academy.lesson, go: () => nav(`/academy/${n + 1}`) })),
    ...CHARACTERS.map((c) => ({ k: 'c' + c.id, icon: c.ini, color: TEAMS[c.team].color, label: t.chars[c.id][0], sub: c.actor, go: () => nav('/characters', { state: { open: c.id } }) })),
    ...t.glossary.map(([a, b], n) => ({ k: 'g' + n, icon: '≡', label: a, sub: b, go: () => nav('/practice', { state: { tab: 'glossary', q: a } }) })),
  ], [t, nav])
  const s = q.trim().toLowerCase()
  const list = (s ? items.filter((x) => (x.label + ' ' + x.sub).toLowerCase().includes(s)) : items).slice(0, 40)
  const run = (x) => { setOpen(false); if (x) setTimeout(x.go, 0) }
  if (!open) return null
  return (
    <div className="palette" onClick={(e) => e.target === e.currentTarget && setOpen(false)} role="dialog" aria-modal="true" aria-label={t.ui.search}>
      <div className="pbox">
        <div className="pin">
          <span>⌕</span>
          <input ref={input} autoFocus value={q} placeholder={t.ui.palette} aria-label={t.ui.palette}
            onChange={(e) => { setQ(e.target.value); setI(0) }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') { e.preventDefault(); setI((n) => Math.min(list.length - 1, n + 1)) }
              if (e.key === 'ArrowUp') { e.preventDefault(); setI((n) => Math.max(0, n - 1)) }
              if (e.key === 'Enter') { e.preventDefault(); run(list[i]) }
            }} />
          <kbd>esc</kbd>
        </div>
        <ul>
          {list.map((x, n) => (
            <li key={x.k}><button className={n === i ? 'on' : ''} onMouseEnter={() => setI(n)} onClick={() => run(x)}>
              <span className="pic" style={x.color ? { background: x.color, color: '#04100a' } : undefined}>{x.icon}</span>
              <span className="pt"><b>{x.label}</b>{x.sub && <small>{x.sub}</small>}</span>
            </button></li>
          ))}
        </ul>
      </div>
    </div>
  )
}
