import { useEffect, useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useLang } from '../i18n.jsx'
import { CHARACTERS, LINKS, TEAMS } from '../data.js'
import Avatar from '../components/Avatar.jsx'
import { markBroken, usePhoto } from '../photos.js'

const byId = Object.fromEntries(CHARACTERS.map((c) => [c.id, c]))

export default function Characters() {
  const { t } = useLang()
  const C = t.characters
  const [team, setTeam] = useState('all')
  const [q, setQ] = useState('')
  const loc = useLocation()
  const [open, setOpen] = useState(loc.state?.open || null)
  const [cmpMode, setCmpMode] = useState(false)
  const [cmp, setCmp] = useState([])

  const list = useMemo(() => {
    const s = q.trim().toLowerCase()
    return CHARACTERS.filter((c) => (team === 'all' || c.team === team) && (!s || `${c.actor} ${t.chars[c.id][0]} ${c.id}`.toLowerCase().includes(s)))
  }, [team, q, t])

  const click = (c) => {
    if (!cmpMode) return setOpen(c.id)
    setCmp((x) => (x.includes(c.id) ? x.filter((y) => y !== c.id) : [...x, c.id].slice(-2)))
  }

  return (
    <section className="wrap section">
      <h1 className="pageTitle" data-text={C.title}>{C.title}</h1>
      <p className="lede">{C.lede}</p>
      <div className="tools">
        <input className="search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={C.search} aria-label={C.search} />
        <button className={`btn ${cmpMode ? '' : 'ghost'}`} aria-pressed={cmpMode} onClick={() => { setCmpMode(!cmpMode); setCmp([]) }}>⇄ {C.compare}</button>
      </div>
      <div className="chips">
        {Object.keys(t.teams).map((k) => (
          <button key={k} className="chip" aria-pressed={team === k} onClick={() => setTeam(k)} style={k !== 'all' ? { '--c': TEAMS[k].color } : undefined}>
            {k !== 'all' && <i className="swatch" />}{t.teams[k]}
          </button>
        ))}
      </div>

      {cmpMode && <Compare ids={cmp} t={t} clear={() => setCmp([])} />}

      <p className="countLine">{list.length} {C.shown}</p>
      <div className="cards">
        {list.map((c, i) => (
          <button key={c.id} className={`card holo-card ${cmp.includes(c.id) ? 'picked' : ''}`} data-tilt="14" style={{ '--c': TEAMS[c.team].color, animationDelay: `${i * 0.02}s` }} onClick={() => click(c)}>
            <Portrait c={c} />
            <span className="cardText"><b>{t.chars[c.id][0]}</b><small>{c.actor}</small><small className="teamName">{t.teams[c.team]}</small></span>
          </button>
        ))}
      </div>
      {open && <CharModal id={open} t={t} onClose={() => setOpen(null)} onOpen={setOpen} />}
    </section>
  )
}

export function CharModal({ id, t, onClose, onOpen }) {
  const c = byId[id]
  const C = t.characters
  const [name, know, powers] = t.chars[id]
  const links = LINKS.filter((l) => l[0] === id || l[1] === id).map((l) => [l[0] === id ? l[1] : l[0], l[2]])
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [onClose])
  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label={name} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="mbox dossier rise" style={{ '--c': TEAMS[c.team].color }}>
        <button className="x" onClick={onClose} aria-label={t.ui.close} autoFocus>×</button>
        <div className="mHead"><Portrait c={c} big /><div><h2>{name}</h2><span className="teamName">{t.teams[c.team]}</span><PhotoCredit c={c} t={t} /></div></div>
        <dl className="dl">
          <dt>{C.played}</dt><dd>{c.actor}</dd>
          <dt>{C.last}</dt><dd>{c.last}</dd>
          <dt>{C.know}</dt><dd>{know}</dd>
          <dt>{C.powers}</dt><dd>{powers}</dd>
        </dl>
        <Bars stats={c.stats} labels={C.stats} />
        <small className="note">{C.compareNote}</small>
        <h3 className="mSub">{C.links}</h3>
        {links.length ? (
          <ul className="linkList">
            {links.map(([o, r]) => (
              <li key={o + r}><button onClick={() => onOpen(o)}><Avatar c={byId[o]} size={32} /><span><b>{t.chars[o][0]}</b><small>{t.rel[r]}</small></span></button></li>
            ))}
          </ul>
        ) : <p className="note">{C.noLinks}</p>}
      </div>
    </div>
  )
}

function Bars({ stats, labels, other }) {
  return (
    <div className="bars">
      {labels.map((l, i) => (
        <div key={l} className="barRow">
          <span>{l}</span>
          <i className="meter"><i style={{ width: `${stats[i] * 10}%` }} /></i>
          {other && <i className="meter alt"><i style={{ width: `${other[i] * 10}%` }} /></i>}
        </div>
      ))}
    </div>
  )
}

function Compare({ ids, t, clear }) {
  const C = t.characters
  const [a, b] = ids.map((i) => byId[i])
  return (
    <div className="panel compare rise">
      <div className="cmpHead">
        <h3>{C.compareTitle}</h3>
        {ids.length > 0 && <button className="btn ghost small" onClick={clear}>{C.clear}</button>}
      </div>
      {ids.length < 2 ? <p className="note">{C.comparePick}</p> : (
        <>
          <div className="vs">
            <span style={{ '--c': TEAMS[a.team].color }}><Avatar c={a} size={44} /><b>{t.chars[a.id][0]}</b></span>
            <em>VS</em>
            <span style={{ '--c': TEAMS[b.team].color }}><Avatar c={b} size={44} /><b>{t.chars[b.id][0]}</b></span>
          </div>
          <div className="cmpBars">
            {C.stats.map((l, i) => (
              <div key={l} className="cmpRow">
                <i className="meter rtl"><i style={{ width: `${a.stats[i] * 10}%`, background: TEAMS[a.team].color }} /></i>
                <span>{l}<small>{a.stats[i]} : {b.stats[i]}</small></span>
                <i className="meter"><i style={{ width: `${b.stats[i] * 10}%`, background: TEAMS[b.team].color }} /></i>
              </div>
            ))}
          </div>
          <small className="note">{C.compareNote}</small>
        </>
      )}
    </div>
  )
}

// Trading-card portrait: the actor's photo, or big initials on the team colour.
function Portrait({ c, big = false }) {
  const photo = usePhoto(c.id)
  return (
    <span className={`portrait ${big ? 'big' : ''} ${photo ? 'hasPhoto' : ''}`} aria-hidden="true">
      {photo
        ? <img src={photo.src} alt="" loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={() => markBroken(c.id)} />
        : <b>{c.ini}</b>}
    </span>
  )
}

function PhotoCredit({ c, t }) {
  const photo = usePhoto(c.id)
  if (!photo?.credit) return null
  return <a className="credit" href={photo.credit} target="_blank" rel="noreferrer">{t.ui.photoCredit} ↗</a>
}
