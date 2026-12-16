import { useState } from 'react'
import { useLang } from '../i18n.jsx'
import { TIMELINE } from '../data.js'

export default function Timeline() {
  const { t } = useLang()
  const T = t.timeline
  const [tier, setTier] = useState(0)
  const [open, setOpen] = useState('tb')
  const list = TIMELINE.filter((x) => !tier || x.tier === tier)
  return (
    <section className="wrap section">
      <h1 className="pageTitle" data-text={T.title}>{T.title}</h1>
      <p className="lede">{T.lede}</p>
      <div className="chips">{T.tiers.map((n, i) => <button key={i} className="chip" aria-pressed={tier === i} onClick={() => setTier(i)}>{n}</button>)}</div>
      <ol className="road">
        {list.map((x, i) => {
          const isOpen = open === x.id
          const [d, w] = T.items[x.id]
          return (
            <li key={x.id} className={`stop reveal tier${x.tier} ${isOpen ? 'open' : ''}`} style={{ animationDelay: `${i * 0.05}s` }}>
              <button className="stopHead" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : x.id)}>
                <span className="yr">{x.year}</span>
                <span className="film">{x.film}</span>
                <span className={`tag t${x.tier}`}>{T.tierNames[x.tier]}</span>
              </button>
              {isOpen && (
                <div className="stopBody rise">
                  <p>{d}</p>
                  <div className="why"><b>{T.why}:</b> {w}</div>
                </div>
              )}
            </li>
          )
        })}
        <li className="stop finale"><div className="stopHead"><span className="yr">17.12.2026</span><span className="film">Avengers: Doomsday</span></div></li>
      </ol>
    </section>
  )
}
