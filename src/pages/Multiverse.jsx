import { useMemo, useRef, useState } from 'react'
import { useLang } from '../i18n.jsx'
import { useStored, K } from '../store.js'
import { UNIVERSES } from '../data.js'

const W = 1000, H = 600
const start = () => UNIVERSES.map((u) => ({ ...u, px: u.x * W, py: u.y * H, pr: u.r * H, dead: false }))

export default function Multiverse() {
  const { t } = useLang()
  const L = t.lab
  const [us, setUs] = useState(start)
  const [drag, setDrag] = useState(null) // { id, dx, dy, moved }
  const [sel, setSel] = useState(null)
  const [boom, setBoom] = useState(null) // { a, b, x, y, n }
  const [tally, setTally] = useStored(K.incursions, 0)
  const svg = useRef(null)

  const toSvg = (e) => {
    const pt = svg.current.createSVGPoint()
    pt.x = e.clientX; pt.y = e.clientY
    return pt.matrixTransform(svg.current.getScreenCTM().inverse())
  }

  const collide = (aId, bId, list) => {
    const a = list.find((u) => u.id === aId), b = list.find((u) => u.id === bId)
    const x = (a.px + b.px) / 2, y = (a.py + b.py) / 2
    setUs(list.map((u) => (u.id === aId || u.id === bId ? { ...u, dead: true, px: x + (u.id === aId ? -8 : 8), py: y } : u)))
    setBoom({ a: aId, b: bId, x, y, n: Date.now() })
    setTally((n) => n + 1)
    setSel(null)
  }

  const down = (e, u) => {
    if (u.dead) return
    const p = toSvg(e)
    svg.current.setPointerCapture(e.pointerId)
    setDrag({ id: u.id, dx: p.x - u.px, dy: p.y - u.py, sx: p.x, sy: p.y, moved: false })
  }
  const move = (e) => {
    if (!drag) return
    const p = toSvg(e)
    const moved = drag.moved || Math.hypot(p.x - drag.sx, p.y - drag.sy) > 6
    if (moved !== drag.moved) setDrag({ ...drag, moved })
    setUs((list) => list.map((u) => (u.id === drag.id ? { ...u, px: Math.max(40, Math.min(W - 40, p.x - drag.dx)), py: Math.max(40, Math.min(H - 40, p.y - drag.dy)) } : u)))
  }
  const up = () => {
    if (!drag) return
    const me = us.find((u) => u.id === drag.id)
    if (!drag.moved) {
      // tap-to-select mode
      if (sel && sel !== me.id) {
        const other = us.find((u) => u.id === sel)
        const list = us.map((u) => (u.id === me.id ? { ...u, px: other.px, py: other.py } : u))
        setUs(list)
        setTimeout(() => collide(me.id, other.id, list), 450)
      } else setSel(sel === me.id ? null : me.id)
    } else {
      const hit = us.find((u) => u.id !== me.id && !u.dead && Math.hypot(u.px - me.px, u.py - me.py) < (u.pr + me.pr) * 0.75)
      if (hit) collide(me.id, hit.id, us)
    }
    setDrag(null)
  }
  const reset = () => { setUs(start()); setBoom(null); setSel(null) }
  const nm = (id) => L && t.universes[id].name

  return (
    <>
      <section className="wrap section">
        <h1 className="pageTitle" data-text={L.title}>{L.title}</h1>
        <p className="lede">{L.lede}</p>
        <div className="labGrid">
          <div className="labStage">
            <svg ref={svg} viewBox={`0 0 ${W} ${H}`} className="cosmos" onPointerMove={move} onPointerUp={up} onPointerCancel={() => setDrag(null)}>
              <defs>
                <radialGradient id="neb" cx="50%" cy="45%" r="70%"><stop offset="0" stopColor="#123a24" /><stop offset="1" stopColor="#050806" /></radialGradient>
                {UNIVERSES.map((u) => (
                  <radialGradient key={u.id} id={`g-${u.id}`} cx="35%" cy="30%" r="75%">
                    <stop offset="0" stopColor="#ffffff" stopOpacity=".55" /><stop offset=".25" stopColor={u.color} stopOpacity=".55" /><stop offset="1" stopColor={u.color} stopOpacity=".08" />
                  </radialGradient>
                ))}
              </defs>
              <rect width={W} height={H} fill="url(#neb)" />
              <Stars />
              {us.map((u) => (
                <g key={u.id} className={`uni ${u.dead ? 'dead' : ''} ${sel === u.id ? 'sel' : ''} ${drag?.id === u.id ? 'dragging' : ''}`}
                  style={{ transform: `translate(${u.px}px, ${u.py}px)` }} onPointerDown={(e) => down(e, u)}>
                  <circle r={u.pr} fill={`url(#g-${u.id})`} stroke={u.color} strokeWidth="2.5" />
                  <circle r={u.pr * 0.72} fill="none" stroke={u.color} strokeOpacity=".35" strokeDasharray="4 8" className="spin" />
                  <text y="-4" textAnchor="middle" className="uName">{t.universes[u.id].name}</text>
                  <text y="20" textAnchor="middle" className="uSub">{t.universes[u.id].sub}</text>
                </g>
              ))}
              {boom && (
                <g key={boom.n} transform={`translate(${boom.x} ${boom.y})`} className="boom">
                  <circle r="20" className="shock" />
                  <circle r="20" className="shock s2" />
                  <circle r="40" className="core" />
                </g>
              )}
            </svg>
            <p className="hint">{L.hint}</p>
          </div>
          <aside className="panel labPanel" aria-live="polite">
            {boom ? (
              <>
                <p className="kicker">{L.incursion}</p>
                <h3>{nm(boom.a)} ✕ {nm(boom.b)}</h3>
                <ol className="stepsList">{L.steps.map((s, i) => <li key={i} style={{ animationDelay: `${i * 0.25}s` }}>{s}</li>)}</ol>
              </>
            ) : (
              <ul className="uniList">
                {UNIVERSES.map((u) => (
                  <li key={u.id}><i style={{ background: u.color }} /><span><b>{t.universes[u.id].name}</b> · {t.universes[u.id].sub}<br /><small>{t.universes[u.id].d}</small></span></li>
                ))}
              </ul>
            )}
            <div className="labFoot">
              <span>{L.tally}: <b>{tally}</b></span>
              <button className="btn ghost" onClick={reset}>{L.reset}</button>
            </div>
          </aside>
        </div>
      </section>
      <TimeTree L={L} />
    </>
  )
}

function Stars() {
  const s = useMemo(() => {
    let seed = 7
    const r = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
    return Array.from({ length: 90 }, () => [r() * W, r() * H, r() * 1.6 + 0.3, r()])
  }, [])
  return <g>{s.map(([x, y, rr, o], i) => <circle key={i} cx={x} cy={y} r={rr} fill="#dfffe9" opacity={0.2 + o * 0.6} className={i % 7 === 0 ? 'twinkle' : ''} />)}</g>
}

// --- Sacred Timeline tree -------------------------------------------------
function buildBranches() {
  let seed = 42
  const r = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
  const out = []
  const grow = (x, y, ang, len, depth) => {
    const x2 = x + Math.cos(ang) * len, y2 = y + Math.sin(ang) * len
    out.push({ x, y, x2, y2, depth })
    if (depth >= 5) return
    const n = depth < 2 ? 3 : 2
    const spread = depth < 2 ? 0.7 : 0.55
    for (let i = 0; i < n; i++) grow(x2, y2, ang + spread * (i - (n - 1) / 2) + (r() - 0.5) * 0.25, len * (0.68 + r() * 0.12), depth + 1)
  }
  grow(500, 400, -Math.PI / 2, 110, 1)
  return out
}

function TimeTree({ L }) {
  const [stage, setStage] = useState(0)
  const br = useMemo(buildBranches, [])
  const S = L.stages[stage]
  return (
    <section className="band">
      <div className="wrap">
        <h2>{L.treeTitle}</h2>
        <p className="lede">{L.treeLede}</p>
        <div className="treeGrid">
          <svg viewBox="0 0 1000 520" className={`tree st${stage}`} role="img" aria-label={S[0]}>
            <rect width="1000" height="520" fill="#050806" />
            <line x1="500" y1="510" x2="500" y2="400" className="trunk" />
            {stage === 0 ? (
              <>
                <line x1="500" y1="380" x2="500" y2="30" className="trunk" />
                {[320, 250, 170, 100].map((y, i) => (
                  <g key={y} className="pruned">
                    <line x1="500" y1={y} x2={i % 2 ? 560 : 440} y2={y - 40} />
                    <text x={i % 2 ? 566 : 420} y={y - 40}>✕</text>
                  </g>
                ))}
              </>
            ) : (
              br.map((b, i) => <line key={i} x1={b.x} y1={b.y} x2={b.x2} y2={b.y2} className="branch" strokeWidth={Math.max(1, 9 - b.depth * 1.5)} style={{ animationDelay: `${b.depth * 0.12}s` }} />)
            )}
            {stage === 3 && (
              <g className="loki" transform="translate(500 470)">
                <path d="M-34 30v-40h68v40" fill="#1b2a1f" stroke="#d2aa52" strokeWidth="3" />
                <circle cy="-26" r="12" fill="#d2aa52" />
                <path d="M-10 -36l-8-16M10 -36l8-16" stroke="#d2aa52" strokeWidth="4" strokeLinecap="round" />
              </g>
            )}
          </svg>
          <div className="panel">
            <input type="range" min="0" max="3" step="1" value={stage} onChange={(e) => setStage(Number(e.target.value))} aria-label={L.treeTitle} className="range" />
            <div className="stageTicks">{L.stages.map((s, i) => <button key={i} className={i === stage ? 'on' : ''} onClick={() => setStage(i)}>{i + 1}</button>)}</div>
            <h3 key={stage} className="rise">{S[0]}</h3>
            <p>{S[1]}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
