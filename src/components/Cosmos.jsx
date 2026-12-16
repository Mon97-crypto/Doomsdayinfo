import { useEffect, useRef } from 'react'

// Site-wide living background: drifting embers with depth + parallax, rare "rift" streaks,
// nebula blobs and floating glyphs/rings layered on top.
const GLYPHS = [
  ['∞', 8, 18, 64, 1], ['◈', 86, 22, 40, 2], ['ᛟ', 12, 62, 54, 3], ['⬡', 91, 58, 70, 1], ['✦', 48, 10, 26, 2],
  ['ᚦ', 72, 84, 46, 3], ['◎', 30, 88, 58, 2], ['ᛉ', 60, 44, 36, 1], ['△', 4, 40, 30, 3], ['✕', 95, 90, 28, 2],
]

export default function Cosmos() {
  const cv = useRef(null)
  useEffect(() => {
    const c = cv.current, g = c.getContext('2d')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w, h, dpr, parts = [], rifts = [], raf, mx = 0, my = 0, tmx = 0, tmy = 0, last = performance.now(), nextRift = 2500
    const make = (anywhere) => {
      const z = 0.25 + Math.random() * 0.75
      return { x: Math.random() * w, y: anywhere ? Math.random() * h : h + 10, z, vy: -(0.08 + Math.random() * 0.35) * z, vx: (Math.random() - 0.5) * 0.12,
        r: 0.6 + z * 1.9, ph: Math.random() * 6.28, gold: Math.random() < 0.12 }
    }
    const size = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1)
      w = window.innerWidth; h = window.innerHeight
      c.width = w * dpr; c.height = h * dpr
      g.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = Math.round(Math.min(160, (w * h) / 9000))
      parts = Array.from({ length: n }, () => make(true))
    }
    const frame = (now) => {
      const dt = Math.min(48, now - last); last = now
      mx += (tmx - mx) * 0.05; my += (tmy - my) * 0.05
      const sy = window.scrollY
      g.clearRect(0, 0, w, h)
      g.globalCompositeOperation = 'lighter'
      for (const p of parts) {
        p.x += p.vx * dt * 0.06; p.y += p.vy * dt * 0.06; p.ph += dt * 0.002
        if (p.y < -20 || p.x < -20 || p.x > w + 20) Object.assign(p, make(false))
        const x = p.x + mx * 26 * p.z, y = ((p.y - sy * 0.12 * p.z) % (h + 40) + h + 40) % (h + 40) - 20 + my * 18 * p.z
        const a = (0.35 + Math.sin(p.ph) * 0.25) * p.z
        const col = p.gold ? '210,170,82' : '53,224,122'
        const grd = g.createRadialGradient(x, y, 0, x, y, p.r * 4)
        grd.addColorStop(0, `rgba(${col},${a})`); grd.addColorStop(1, `rgba(${col},0)`)
        g.fillStyle = grd; g.beginPath(); g.arc(x, y, p.r * 4, 0, 6.283); g.fill()
        g.fillStyle = `rgba(230,255,240,${a})`; g.beginPath(); g.arc(x, y, p.r * 0.6, 0, 6.283); g.fill()
      }
      nextRift -= dt
      if (nextRift < 0) {
        nextRift = 3500 + Math.random() * 6000
        const fromLeft = Math.random() < 0.5
        rifts.push({ x: fromLeft ? -50 : w + 50, y: Math.random() * h * 0.6, vx: (fromLeft ? 1 : -1) * (0.9 + Math.random()), vy: 0.25 + Math.random() * 0.3, life: 1 })
      }
      rifts = rifts.filter((r) => r.life > 0)
      for (const r of rifts) {
        r.x += r.vx * dt; r.y += r.vy * dt; r.life -= dt / 1400
        const tx = r.x - r.vx * 160, ty = r.y - r.vy * 160
        const lg = g.createLinearGradient(r.x, r.y, tx, ty)
        lg.addColorStop(0, `rgba(240,255,245,${r.life})`); lg.addColorStop(0.3, `rgba(53,224,122,${r.life * 0.6})`); lg.addColorStop(1, 'rgba(53,224,122,0)')
        g.strokeStyle = lg; g.lineWidth = 2; g.beginPath(); g.moveTo(r.x, r.y); g.lineTo(tx, ty); g.stroke()
      }
      g.globalCompositeOperation = 'source-over'
      raf = requestAnimationFrame(frame)
    }
    const onMove = (e) => { tmx = e.clientX / w - 0.5; tmy = e.clientY / h - 0.5 }
    const onVis = () => { cancelAnimationFrame(raf); if (!document.hidden && !still) { last = performance.now(); raf = requestAnimationFrame(frame) } }
    size()
    window.addEventListener('resize', size)
    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('visibilitychange', onVis)
    if (still) frame(performance.now()), cancelAnimationFrame(raf)
    else raf = requestAnimationFrame(frame)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', size); window.removeEventListener('pointermove', onMove); document.removeEventListener('visibilitychange', onVis) }
  }, [])
  return (
    <div className="cosmos-bg" aria-hidden="true">
      <i className="neb n1" /><i className="neb n2" /><i className="neb n3" />
      <canvas ref={cv} />
      {GLYPHS.map(([ch, x, y, s, d], i) => (
        <span key={i} className={`glyph d${d}`} style={{ left: `${x}%`, top: `${y}%`, fontSize: s, animationDelay: `${-i * 1.7}s` }}>{ch}</span>
      ))}
      <i className="halo h1" /><i className="halo h2" />
    </div>
  )
}
