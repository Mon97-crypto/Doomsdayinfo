import { useMemo, useState } from 'react'
import { useLang } from '../i18n.jsx'
import { useStored, K } from '../store.js'
import { WATCH } from '../data.js'

const fmt = (m) => `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, '0')}m`

export default function Watch() {
  const { t } = useLang()
  const T = t.watch
  const [hours, setHours] = useState(4)
  const [seen, setSeen] = useStored(K.watched, {})
  const plan = useMemo(() => {
    let left = hours * 60
    const out = []
    for (const w of [...WATCH].sort((a, b) => a.pri - b.pri)) {
      if (seen[w.id] || w.min > left) continue
      out.push(w); left -= w.min
    }
    return out
  }, [hours, seen])
  const total = plan.reduce((s, w) => s + w.min, 0)
  return (
    <section className="wrap section">
      <h1 className="pageTitle" data-text={T.title}>{T.title}</h1>
      <p className="lede">{T.lede}</p>
      <div className="watchGrid">
        <div className="panel">
          <label className="hoursLabel"><b>{hours}</b> {T.hours}</label>
          <input className="range" type="range" min="1" max="14" value={hours} onChange={(e) => setHours(Number(e.target.value))} aria-label={T.hours} />
          <h3>{T.plan}</h3>
          {plan.length ? (
            <>
              <div className="planBar">{plan.map((w) => <i key={w.id} className={`p${w.pri}`} style={{ flex: w.min }} title={w.title} />)}<i className="free" style={{ flex: Math.max(0, hours * 60 - total) }} /></div>
              <ol className="planList">{plan.map((w) => <li key={w.id}><b>{w.title}</b><small>{fmt(w.min)} · {T.notes[w.id]}</small></li>)}</ol>
              <p className="note">{T.total}: {fmt(total)} · {T.approx}</p>
            </>
          ) : <p className="note">{T.planEmpty}</p>}
        </div>
        <div>
          <h3>{T.list}</h3>
          {[1, 2, 3].map((p) => (
            <div key={p} className="wlGroup">
              <h4 className={`tag t${p}`}>{T.pri[p]}</h4>
              {WATCH.filter((w) => w.pri === p).map((w) => (
                <label key={w.id} className={`wlItem reveal ${seen[w.id] ? 'done' : ''}`}>
                  <input type="checkbox" checked={!!seen[w.id]} onChange={(e) => setSeen({ ...seen, [w.id]: e.target.checked })} />
                  <span><b>{w.title}</b><small>{fmt(w.min)} · {T.notes[w.id]}</small></span>
                </label>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
