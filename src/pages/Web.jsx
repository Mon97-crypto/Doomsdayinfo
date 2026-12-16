import { useMemo, useState } from 'react'
import { useLang } from '../i18n.jsx'
import { CHARACTERS, LINKS, TEAMS } from '../data.js'
import { CharModal } from './Characters.jsx'

const S = 760, CX = S / 2, CY = S / 2, R = 300

export default function Web() {
  const { t } = useLang()
  const [sel, setSel] = useState('doom')
  const [open, setOpen] = useState(null)
  const pos = useMemo(() => {
    const p = {}
    CHARACTERS.forEach((c, i) => {
      const a = (i / CHARACTERS.length) * Math.PI * 2 - Math.PI / 2
      p[c.id] = [CX + Math.cos(a) * R, CY + Math.sin(a) * R, a]
    })
    return p
  }, [])
  const mine = LINKS.filter((l) => l[0] === sel || l[1] === sel)
  const lit = new Set(mine.flatMap((l) => [l[0], l[1]]))
  return (
    <section className="wrap section">
      <h1 className="pageTitle" data-text={t.web.title}>{t.web.title}</h1>
      <p className="lede">{t.web.lede}</p>
      <div className="webGrid">
        <svg viewBox={`-80 -10 ${S + 160} ${S + 20}`} className="web" role="img" aria-label={t.web.title}>
          <circle cx={CX} cy={CY} r={R} fill="none" stroke="var(--line)" strokeDasharray="2 10" />
          {LINKS.map(([a, b, r]) => {
            const on = sel && (a === sel || b === sel)
            const [x1, y1] = pos[a], [x2, y2] = pos[b]
            const mx = (x1 + x2) / 2 * 0.7 + CX * 0.3, my = (y1 + y2) / 2 * 0.7 + CY * 0.3
            return (
              <g key={a + b} className={`edge ${on ? 'on' : ''} ${sel && !on ? 'dim' : ''}`}>
                <path d={`M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`} />
                {on && <text x={0.09 * x1 + 0.42 * mx + 0.49 * x2} y={0.09 * y1 + 0.42 * my + 0.49 * y2} textAnchor="middle" className="edgeLabel">{t.rel[r]}</text>}
              </g>
            )
          })}
          {CHARACTERS.map((c) => {
            const [x, y, a] = pos[c.id]
            const on = c.id === sel, near = lit.has(c.id)
            const lx = Math.cos(a) * 36, ly = Math.sin(a) * 36
            return (
              <g key={c.id} className={`node ${on ? 'on' : ''} ${sel && !near ? 'dim' : ''}`} transform={`translate(${x} ${y})`}
                onClick={() => setSel(on ? null : c.id)} role="button" tabIndex={0} aria-label={t.chars[c.id][0]}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setSel(c.id)}>
                <circle r={on ? 24 : 18} fill={TEAMS[c.team].color} />
                <text textAnchor="middle" dy="5" className="nodeIni">{c.ini}</text>
                <text x={lx} y={ly + 4} textAnchor={Math.abs(lx) < 8 ? 'middle' : lx > 0 ? 'start' : 'end'} className="nodeName">{t.chars[c.id][0].split(' / ')[0]}</text>
              </g>
            )
          })}
        </svg>
        <aside className="panel">
          {sel ? (
            <>
              <h3>{t.chars[sel][0]}</h3>
              <ul className="linkList">
                {mine.map(([a, b, r]) => {
                  const o = a === sel ? b : a
                  return <li key={o + r}><button onClick={() => setSel(o)}><i className="swatch" style={{ '--c': TEAMS[CHARACTERS.find((c) => c.id === o).team].color }} /><span><b>{t.chars[o][0]}</b><small>{t.rel[r]}</small></span></button></li>
                })}
              </ul>
              {!mine.length && <p className="note">{t.characters.noLinks}</p>}
              <button className="btn ghost" onClick={() => setOpen(sel)}>{t.characters.know} →</button>
            </>
          ) : <p className="note">{t.web.pick}</p>}
          <div className="legend">{Object.keys(TEAMS).map((k) => <span key={k}><i className="swatch" style={{ '--c': TEAMS[k].color }} />{t.teams[k]}</span>)}</div>
        </aside>
      </div>
      {open && <CharModal id={open} t={t} onClose={() => setOpen(null)} onOpen={setOpen} />}
    </section>
  )
}
