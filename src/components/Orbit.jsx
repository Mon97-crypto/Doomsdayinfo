import { useEffect, useRef } from 'react'
import { CHARACTERS, TEAMS } from '../data.js'
import { markBroken, usePhoto } from '../photos.js'

const PICK = ['thor', 'steve', 'sam', 'yelena', 'reed', 'sue', 'xavier', 'magneto', 'shuri', 'loki', 'bob', 'cyclops']

// Character badges circling the mask on a tilted ellipse: in front of it, then behind it.
export default function Orbit({ names }) {
  const refs = useRef([])
  useEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf, a0 = 0, last = performance.now()
    const n = PICK.length
    const step = (now) => {
      a0 += (now - last) * 0.00018; last = now
      refs.current.forEach((el, i) => {
        if (!el) return
        const a = a0 + (i / n) * Math.PI * 2
        const x = Math.cos(a) * 46, y = Math.sin(a) * 13, z = Math.sin(a)
        const s = 0.62 + (z + 1) * 0.28
        el.style.transform = `translate(-50%, -50%) translate(${x}cqw, ${y}cqw) scale(${s})`
        el.style.zIndex = z > 0 ? 6 : 1
        el.style.opacity = String(0.35 + (z + 1) * 0.33)
        el.style.filter = z > 0 ? 'none' : `blur(${(-z * 2).toFixed(1)}px)`
      })
      if (!still) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [])
  return (
    <div className="orbit" aria-hidden="true">
      {PICK.map((id, i) => {
        const c = CHARACTERS.find((x) => x.id === id)
        return (
          <span key={id} ref={(el) => (refs.current[i] = el)} className="orb-item" style={{ '--c': TEAMS[c.team].color }}>
            <OrbFace c={c} /><small>{names[id][0].split(' / ')[0]}</small>
          </span>
        )
      })}
    </div>
  )
}

function OrbFace({ c }) {
  const photo = usePhoto(c.id)
  return <b className={photo ? 'hasPhoto' : ''}>{photo ? <img src={photo.small} alt="" decoding="async" referrerPolicy="no-referrer" onError={() => markBroken(c.id)} /> : c.ini}</b>
}
