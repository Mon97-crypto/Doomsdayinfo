import { useEffect, useRef, useState } from 'react'

// The armoured mask; its eyes follow the pointer.
export default function DoomMask({ onClick }) {
  const ref = useRef(null)
  const [look, setLook] = useState({ x: 0, y: 0 })
  useEffect(() => {
    const move = (e) => {
      const el = ref.current
      if (!el) return
      const b = el.getBoundingClientRect()
      const dx = (e.clientX - (b.left + b.width / 2)) / window.innerWidth
      const dy = (e.clientY - (b.top + b.height * 0.47)) / window.innerHeight
      setLook({ x: Math.max(-1, Math.min(1, dx * 2)), y: Math.max(-1, Math.min(1, dy * 2)) })
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [])
  const ex = look.x * 10, ey = look.y * 4
  return (
    <svg ref={ref} className="mask" viewBox="0 0 400 440" aria-hidden="true" onClick={onClick} style={{ '--tilt-x': `${look.y * -4}deg`, '--tilt-y': `${look.x * 6}deg` }}>
      <defs>
        <linearGradient id="steel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#dfe7e2" /><stop offset=".45" stopColor="#87948d" /><stop offset="1" stopColor="#262f2b" /></linearGradient>
        <linearGradient id="hood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#23874d" /><stop offset="1" stopColor="#04180c" /></linearGradient>
        <radialGradient id="eg"><stop offset="0" stopColor="#f1fff6" /><stop offset=".35" stopColor="#35e07a" /><stop offset="1" stopColor="#35e07a" stopOpacity="0" /></radialGradient>
        <filter id="glow"><feGaussianBlur stdDeviation="6" /></filter>
      </defs>
      <path d="M200 10C95 10 40 100 38 210c-2 110 30 190 52 230h220c22-40 54-120 52-230C360 100 305 10 200 10Z" fill="url(#hood)" />
      <path d="M86 120c20-50 60-80 114-84M314 120c-20-50-60-80-114-84" stroke="#2fa863" strokeWidth="2" fill="none" opacity=".45" />
      <path d="M200 70c-62 0-98 40-100 110-2 60 10 130 40 175 18 28 40 40 60 40s42-12 60-40c30-45 42-115 40-175-2-70-38-110-100-110Z" fill="url(#steel)" stroke="#1c2420" strokeWidth="3" />
      <path d="M200 72v318" stroke="#3b4741" strokeWidth="2" />
      <path d="M112 175c30-12 60-14 76-6M288 175c-30-12-60-14-76-6" stroke="#2b3530" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M122 195l60 4-8 16-48-4zM278 195l-60 4 8 16 48-4z" fill="#030805" />
      <g className="eyes" transform={`translate(${ex} ${ey})`}>
        <ellipse cx="152" cy="205" rx="40" ry="16" fill="url(#eg)" filter="url(#glow)" />
        <ellipse cx="248" cy="205" rx="40" ry="16" fill="url(#eg)" filter="url(#glow)" />
        <ellipse cx="152" cy="205" rx="22" ry="6" fill="#eafff1" opacity=".9" />
        <ellipse cx="248" cy="205" rx="22" ry="6" fill="#eafff1" opacity=".9" />
      </g>
      <path d="M200 230l-14 60h28z" fill="#5b6862" opacity=".7" />
      <rect x="160" y="310" width="80" height="34" rx="6" fill="#141b17" />
      <g stroke="#56635c" strokeWidth="3"><path d="M172 312v30M186 312v30M200 312v30M214 312v30M228 312v30" /></g>
      <g fill="#2b3530"><circle cx="118" cy="140" r="5" /><circle cx="282" cy="140" r="5" /><circle cx="125" cy="300" r="5" /><circle cx="275" cy="300" r="5" /><circle cx="200" cy="96" r="5" /></g>
    </svg>
  )
}
