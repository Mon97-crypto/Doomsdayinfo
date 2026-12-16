import { Link } from 'react-router-dom'
import { useLang } from '../i18n.jsx'
import { useProgress } from '../progress.js'
import { WATCH } from '../data.js'
import Countdown from '../components/Countdown.jsx'
import DoomMask from '../components/DoomMask.jsx'
import Ring from '../components/Ring.jsx'

const ICONS = { academy: '∞', multiverse: '◎', characters: '28', web: '⌬', timeline: '11', practice: '?', watch: '▶' }

export default function Home() {
  const { t } = useLang()
  const h = t.home
  const p = useProgress()
  const firstOpen = Math.min(p.lessons.length, 5)
  return (
    <>
      <section className="hero">
        <div className="wrap heroGrid">
          <div className="heroText rise">
            <p className="kicker">{h.kicker}</p>
            <h1><span>{h.h1a}</span><em>{h.h1b}</em></h1>
            <p className="sub">{h.sub}</p>
            <div className="ctas">
              <Link className="btn" to={`/academy/${firstOpen + 1}`}>{p.lessons.length ? t.ui.continue : h.cta} →</Link>
              <Link className="btn ghost" to="/characters">{h.cta2}</Link>
            </div>
            <Countdown />
          </div>
          <div className="heroArt"><DoomMask /></div>
        </div>
        <div className="wrap"><dl className="facts">{h.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>{h.progressTitle}</h2>
          <div className="progressRow">
            <div className="bigReady"><Ring value={p.ready} size={132} stroke={12} label={t.ui.readyTitle} /><span>{t.ui.readyTitle}</span></div>
            <div className="stats4">
              <Stat n={`${p.lessons.length}/6`} l={h.lessons} pct={(p.lessons.length / 6) * 100} />
              <Stat n={`${p.quizBest}%`} l={h.quizBest} pct={p.quizBest} />
              <Stat n={`${Math.min(p.cards.length, 16)}/16`} l={h.cards} pct={(Math.min(p.cards.length, 16) / 16) * 100} />
              <Stat n={`${p.seen}/${WATCH.length}`} l={h.watched} pct={(p.seen / WATCH.length) * 100} />
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>{h.explore}</h2>
          <div className="features">
            {h.features.map(([k, title, d]) => (
              <Link key={k} to={`/${k}`} className={`feature f-${k}`}>
                <span className="fIcon">{ICONS[k]}</span>
                <h3>{title}</h3>
                <p>{d}</p>
                <span className="arrow">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>{h.tipsTitle}</h2>
          <div className="tips">{h.tips.map(([a, b]) => <div className="tip" key={a}><b>{a}</b><p>{b}</p></div>)}</div>
        </div>
      </section>
    </>
  )
}

function Stat({ n, l, pct }) {
  return (
    <div className="stat">
      <b>{n}</b><span>{l}</span>
      <i className="meter"><i style={{ width: `${pct}%` }} /></i>
    </div>
  )
}
