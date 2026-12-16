import { createPortal } from 'react-dom'
import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../i18n.jsx'
import { useProgress } from '../progress.js'
import { CHARACTERS, WATCH } from '../data.js'
import { burst } from '../fx.js'
import Countdown from '../components/Countdown.jsx'
import DoomMask from '../components/DoomMask.jsx'
import Orbit from '../components/Orbit.jsx'
import Ring from '../components/Ring.jsx'

const ICONS = { academy: '∞', multiverse: '◎', characters: '28', web: '⌬', timeline: '11', practice: '?', watch: '▶' }
const RUNES = 'VICTOR VON DOOM ✦ LATVERIA ✦ EARTH-616 ✦ EARTH-828 ✦ INCURSION ✦ SECRET WARS ✦ '

export default function Home() {
  const { t } = useLang()
  const h = t.home
  const p = useProgress()
  const firstOpen = Math.min(p.lessons.length, 5)
  const clicks = useRef(0)
  const [doom, setDoom] = useState(false)
  const poke = (e) => {
    burst(e.clientX, e.clientY, { count: 10, spread: 60 })
    clicks.current += 1
    if (clicks.current >= 5 && !doom) {
      clicks.current = 0
      setDoom(true)
      document.documentElement.classList.add('doom-mode')
      burst(window.innerWidth / 2, window.innerHeight / 2, { count: 70, spread: 420 })
      setTimeout(() => { setDoom(false); document.documentElement.classList.remove('doom-mode') }, 3600)
    }
  }
  const title = `${h.h1a}`
  return (
    <>
      <section className="hero">
        <div className="wrap heroGrid">
          <div className="heroText">
            <p className="signal"><span className="live" />{t.ui.transmission} · {h.kicker}</p>
            <h1>
              <span className="glitch" data-text={title}>{title}</span>
              <em>{h.h1b}</em>
            </h1>
            <p className="sub">{h.sub}</p>
            <div className="ctas">
              <Link className="btn glow" to={`/academy/${firstOpen + 1}`}>{p.lessons.length ? t.ui.continue : h.cta} →</Link>
              <Link className="btn ghost" to="/characters">{h.cta2}</Link>
            </div>
            <Countdown />
          </div>
          <div className="heroArt">
            <svg className="runes" viewBox="0 0 500 500" aria-hidden="true">
              <defs><path id="rp" d="M250 250m-215 0a215 215 0 1 1 430 0a215 215 0 1 1-430 0" /><path id="rp2" d="M250 250m-180 0a180 180 0 1 1 360 0a180 180 0 1 1-360 0" /></defs>
              <circle cx="250" cy="250" r="232" className="rc" /><circle cx="250" cy="250" r="198" className="rc dash" />
              <g className="spinA"><text><textPath href="#rp">{RUNES + RUNES}</textPath></text></g>
              <g className="spinB"><text className="small"><textPath href="#rp2">{'ᛞᛟᛟᛗ ✦ ᚱᛖᚲᚾ ✦ ᛚᚨᛏᚹᛖᚱᛁᚨ ✦ '.repeat(4)}</textPath></text></g>
            </svg>
            <div className="maskWrap"><DoomMask onClick={poke} /></div>
            <Orbit names={t.chars} />
            <span className="holo hA" data-tilt="14">{t.universes.u616.name}<small>{t.universes.u616.sub}</small></span>
            <span className="holo hB" data-tilt="14">{t.universes.u828.name}<small>{t.universes.u828.sub}</small></span>
            <span className="holo hC warn" data-tilt="14">⚠ {t.lab.incursion}</span>
          </div>
        </div>
        <div className="ticker" aria-hidden="true">
          <div className="track">{[0, 1].map((k) => <span key={k}>{CHARACTERS.map((c) => <em key={c.id}>{t.chars[c.id][0]}<i>✦</i></em>)}</span>)}</div>
        </div>
        <div className="wrap"><dl className="facts reveal">{h.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2 className="reveal">{h.progressTitle}</h2>
          <div className="progressRow">
            <div className="bigReady reveal"><div className="readyCore"><Ring value={p.ready} size={150} stroke={12} label={t.ui.readyTitle} /></div><span>{t.ui.readyTitle}</span></div>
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
          <h2 className="reveal">{h.explore}</h2>
          <div className="bento">
            {h.features.map(([k, title, d], i) => (
              <Link key={k} to={`/${k}`} className={`feature f-${k} reveal`} style={{ transitionDelay: `${i * 60}ms` }} data-tilt="7">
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
          <h2 className="reveal">{h.tipsTitle}</h2>
          <div className="tips">{h.tips.map(([a, b], i) => <div className="tip reveal" key={a} data-tilt="10" style={{ transitionDelay: `${i * 80}ms` }}><b>{a}</b><p>{b}</p></div>)}</div>
        </div>
      </section>

      {doom && createPortal(<div className="doomOverlay" role="alert"><span className="glitch" data-text={t.ui.doomMode}>{t.ui.doomMode}</span></div>, document.body)}
    </>
  )
}

function Stat({ n, l, pct }) {
  return (
    <div className="stat reveal" data-tilt="10">
      <b>{n}</b><span>{l}</span>
      <i className="meter"><i style={{ width: `${pct}%` }} /></i>
    </div>
  )
}
