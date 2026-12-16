import { useEffect, useState } from 'react'
import { useLang } from '../i18n.jsx'
import { useStored, K } from '../store.js'
import { QUIZ_ANSWERS } from '../data.js'
import { useLocation } from 'react-router-dom'
import { burst } from '../fx.js'

export default function Practice() {
  const { t } = useLang()
  const P = t.practice
  const loc = useLocation()
  const [tab, setTab] = useState(loc.state?.tab || 'flash')
  return (
    <section className="wrap section">
      <h1 className="pageTitle" data-text={P.title}>{P.title}</h1>
      <p className="lede">{P.lede}</p>
      <div className="tabs" role="tablist">
        {['flash', 'quiz', 'glossary'].map((k) => <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)}>{P[k]}</button>)}
      </div>
      {tab === 'flash' && <Flash t={t} />}
      {tab === 'quiz' && <Quiz t={t} />}
      {tab === 'glossary' && <Glossary t={t} initial={loc.state?.q || ''} />}
    </section>
  )
}

function Flash({ t }) {
  const P = t.practice
  const G = t.glossary
  const [known, setKnown] = useStored(K.cards, [])
  const [queue, setQueue] = useState(() => G.map((_, i) => i).filter((i) => !known.includes(i)))
  const [flip, setFlip] = useState(false)
  const cur = queue[0]
  const answer = (ok, e) => {
    setFlip(false)
    if (ok && e) burst(e.clientX, e.clientY, { count: 18 })
    if (ok) { setKnown((k) => (k.includes(cur) ? k : [...k, cur])); setQueue((q) => q.slice(1)) }
    else setQueue((q) => [...q.slice(1), q[0]])
  }
  const restart = () => { setKnown([]); setQueue(G.map((_, i) => i)); setFlip(false) }
  return (
    <div className="flashWrap">
      <div className="flashTop"><span>{Math.min(known.length, G.length)} / {G.length} {P.known}</span><i className="meter"><i style={{ width: `${(known.length / G.length) * 100}%` }} /></i></div>
      {cur === undefined ? (
        <div className="panel center"><h3>{P.allKnown}</h3><button className="btn ghost" onClick={restart}>{P.restart}</button></div>
      ) : (
        <>
          <button className={`flash ${flip ? 'flipped' : ''}`} onClick={() => setFlip(!flip)} aria-label={P.flip}>
            <span className="inner">
              <span className="face front"><b>{G[cur][0]}</b><small>{P.flip}</small></span>
              <span className="face back"><b>{G[cur][0]}</b><span>{G[cur][1]}</span></span>
            </span>
          </button>
          <div className="flashBtns">
            <button className="btn ghost" onClick={(e) => answer(false, e)}>↺ {P.again}</button>
            <button className="btn" onClick={(e) => answer(true, e)}>✓ {P.know}</button>
          </div>
        </>
      )}
    </div>
  )
}

const shuffle = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[b[i], b[j]] = [b[j], b[i]] } return b }

function Quiz({ t }) {
  const P = t.practice
  const [best, setBest] = useStored(K.quiz, 0)
  const [order, setOrder] = useState(null)
  const [i, setI] = useState(0)
  const [score, setScore] = useState(0)
  const [pick, setPick] = useState(null)
  const begin = (n) => { setOrder(shuffle(t.quiz.map((_, k) => k)).slice(0, n)); setI(0); setScore(0); setPick(null) }
  const done = order && i >= order.length
  const pct = order ? Math.round((score / order.length) * 100) : 0
  useEffect(() => { if (done && pct > best) setBest(pct); if (done && pct >= 80) burst(window.innerWidth / 2, window.innerHeight / 2, { count: 80, spread: 400 }) }, [done]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!order) {
    return (
      <div className="panel quizStart">
        <p>{P.best}: <b>{best}%</b></p>
        <div className="row"><button className="btn" onClick={() => begin(5)}>{P.quick}</button><button className="btn ghost" onClick={() => begin(15)}>{P.full}</button></div>
      </div>
    )
  }
  if (done) {
    const r = pct >= 80 ? 2 : pct >= 50 ? 1 : 0
    return (
      <div className="panel center rise">
        <div className="bigScore">{score}/{order.length}</div>
        <h3>{P.res[r]}</h3>
        <p className="note">{P.best}: {Math.max(best, pct)}%</p>
        <div className="row"><button className="btn" onClick={() => begin(order.length)}>{P.again2}</button></div>
      </div>
    )
  }
  const qi = order[i]
  const [q, opts, why] = t.quiz[qi]
  const ans = QUIZ_ANSWERS[qi]
  const choose = (k, e) => { if (pick !== null) return; setPick(k); if (k === ans) { setScore((s) => s + 1); burst(e.clientX, e.clientY, { count: 30 }) } }
  return (
    <div className="panel quiz rise" key={i}>
      <div className="qTop"><span>{P.q} {i + 1} / {order.length}</span><span>{P.score}: {score}</span></div>
      <i className="meter"><i style={{ width: `${(i / order.length) * 100}%` }} /></i>
      <h3>{q}</h3>
      <div className="opts">
        {opts.map((o, k) => (
          <button key={k} className={`opt ${pick !== null ? (k === ans ? 'ok' : k === pick ? 'no' : '') : ''}`} disabled={pick !== null} onClick={(e) => choose(k, e)}>{o}</button>
        ))}
      </div>
      {pick !== null && (
        <>
          <div className={`feedback ${pick === ans ? 'ok' : 'no'}`} role="status">{why}</div>
          <button className="btn" onClick={() => { setI(i + 1); setPick(null) }}>{i === order.length - 1 ? P.seeScore : P.nextQ} →</button>
        </>
      )}
    </div>
  )
}

function Glossary({ t, initial }) {
  const [q, setQ] = useState(initial)
  const s = q.trim().toLowerCase()
  const list = t.glossary.filter(([a, b]) => !s || (a + ' ' + b).toLowerCase().includes(s))
  return (
    <>
      <input className="search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.practice.search} aria-label={t.practice.search} />
      <dl className="glossary">{list.map(([a, b]) => <div key={a} data-tilt="6"><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
    </>
  )
}
