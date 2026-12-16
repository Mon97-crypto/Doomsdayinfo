import { useEffect, useId, useRef, useState } from 'react'

// Victor von Doom's armoured mask, drawn as lit, brushed steel inside a heavy hood.
// The burning eyes track the pointer, narrow when you hover over him and shed embers.
const mirror = (d) => d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (_, x, y) => `${400 - x} ${y}`)

const FACE = 'M200 84C142 84 106 116 102 172C99 222 105 282 122 330C138 374 168 404 200 412C232 404 262 374 278 330C295 282 301 222 298 172C294 116 258 84 200 84Z'
const SOCKET_L = 'M110 188Q152 186 190 210L184 232Q150 226 116 208Z'
const BROW_L = 'M100 168Q150 140 200 170L200 194Q152 164 104 190Z'
const CHEEK_L = 'M118 236Q150 246 178 238L182 300Q156 318 132 336Q116 290 118 236Z'
const EYE_L = { cx: 151, cy: 210 }
const EYE_R = { cx: 249, cy: 210 }

export default function DoomMask({ onClick }) {
  const ref = useRef(null)
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
  const u = (n) => `url(#${n}${id})`
  const [look, setLook] = useState({ x: 0, y: 0 })
  const [glare, setGlare] = useState(false)

  useEffect(() => {
    const move = (e) => {
      const el = ref.current
      if (!el) return
      const b = el.getBoundingClientRect()
      const dx = (e.clientX - (b.left + b.width / 2)) / window.innerWidth
      const dy = (e.clientY - (b.top + b.height * 0.46)) / window.innerHeight
      setLook({ x: Math.max(-1, Math.min(1, dx * 2.4)), y: Math.max(-1, Math.min(1, dy * 2.4)) })
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [])

  const px = look.x * 11, py = look.y * 4

  const eye = (e, socket, side) => (
    <g key={side}>
      <g clipPath={u('sock' + side)}>
        <path d={socket} fill="#010402" />
        <ellipse cx={e.cx} cy={e.cy + 8} rx="44" ry="20" fill={u('iris')} className="eyeCore" />
        <g transform={`translate(${px} ${py})`} className="pupilTrack">
          <ellipse cx={e.cx} cy={e.cy + 8} rx="15" ry="10" fill={u('hot')} />
          <ellipse cx={e.cx} cy={e.cy + 8} rx="3.6" ry="13" fill="#010402" className="pupil" />
        </g>
      </g>
    </g>
  )

  return (
    <svg ref={ref} className={`mask ${glare ? 'glare' : ''}`} viewBox="0 0 400 460" aria-hidden="true" onClick={onClick}
      onPointerEnter={() => setGlare(true)} onPointerLeave={() => setGlare(false)}
      style={{ '--tilt-x': `${look.y * -5}deg`, '--tilt-y': `${look.x * 7}deg` }}>
      <defs>
        {/* brushed steel: base tone, vertical grain, then a moving specular highlight off the bevels */}
        <linearGradient id={'steel' + id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e9efeb" /><stop offset=".28" stopColor="#a9b4ae" /><stop offset=".55" stopColor="#6b7771" /><stop offset=".8" stopColor="#353e3a" /><stop offset="1" stopColor="#161c19" />
        </linearGradient>
        <linearGradient id={'steelDark' + id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#9aa59f" /><stop offset=".5" stopColor="#4c5752" /><stop offset="1" stopColor="#141916" />
        </linearGradient>
        <linearGradient id={'nose' + id} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#c9d2cd" /><stop offset=".5" stopColor="#7d8983" /><stop offset=".52" stopColor="#3a433f" /><stop offset="1" stopColor="#222925" />
        </linearGradient>
        <filter id={'metal' + id} x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.9 0.025" numOctaves="2" seed="7" result="grain" />
          <feColorMatrix in="grain" type="matrix" values="0 0 0 .33 .33  0 0 0 .33 .33  0 0 0 .33 .33  0 0 0 0 .55" result="g" />
          <feComposite in="g" in2="SourceAlpha" operator="in" result="gIn" />
          <feBlend in="gIn" in2="SourceGraphic" mode="soft-light" result="brushed" />
          <feGaussianBlur in="SourceAlpha" stdDeviation="5" result="bump" />
          <feSpecularLighting in="bump" surfaceScale="6" specularConstant="1" specularExponent="26" lightingColor="#f2fff7" result="spec">
            <fePointLight x="110" y="30" z="260" />
          </feSpecularLighting>
          <feComposite in="spec" in2="SourceAlpha" operator="in" result="specIn" />
          <feBlend in="specIn" in2="brushed" mode="screen" />
        </filter>
        {/* hood fabric */}
        <linearGradient id={'hood' + id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a9a58" /><stop offset=".4" stopColor="#14613a" /><stop offset="1" stopColor="#04160b" />
        </linearGradient>
        <radialGradient id={'hoodRim' + id} cx=".5" cy=".42" r=".55">
          <stop offset=".55" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".75" />
        </radialGradient>
        <filter id={'cloth' + id} colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency=".012 .08" numOctaves="3" seed="2" result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 .33 .33  0 0 0 .33 .33  0 0 0 .33 .33  0 0 0 0 .5" result="ng" />
          <feComposite in="ng" in2="SourceAlpha" operator="in" result="nIn" />
          <feBlend in="nIn" in2="SourceGraphic" mode="soft-light" />
        </filter>
        <filter id={'soft' + id} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="9" /></filter>
        <filter id={'bloom' + id} x="-60%" y="-120%" width="220%" height="340%"><feGaussianBlur stdDeviation="7" /></filter>
        {/* the eyes */}
        <radialGradient id={'iris' + id}>
          <stop offset="0" stopColor="#f6fff9" /><stop offset=".18" stopColor="#b8ffd2" /><stop offset=".42" stopColor="#35e07a" /><stop offset=".75" stopColor="#0c6b35" /><stop offset="1" stopColor="#021208" />
        </radialGradient>
        <radialGradient id={'hot' + id}><stop offset="0" stopColor="#ffffff" /><stop offset=".6" stopColor="#d8ffe6" /><stop offset="1" stopColor="#7dffb0" stopOpacity="0" /></radialGradient>
        <radialGradient id={'spill' + id}><stop offset="0" stopColor="#35e07a" stopOpacity=".55" /><stop offset="1" stopColor="#35e07a" stopOpacity="0" /></radialGradient>
        <radialGradient id={'rivet' + id} cx=".35" cy=".3"><stop offset="0" stopColor="#f3f7f5" /><stop offset=".45" stopColor="#7c8882" /><stop offset="1" stopColor="#1b211e" /></radialGradient>
        <linearGradient id={'fadeG' + id} x1="0" y1="0" x2="0" y2="1"><stop offset=".72" stopColor="#fff" /><stop offset="1" stopColor="#000" /></linearGradient>
        <mask id={'fade' + id} maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="460"><rect width="400" height="460" fill={u('fadeG')} /></mask>
        <clipPath id={'face' + id}><path d={FACE} /></clipPath>
        <clipPath id={'sockL' + id}><path d={SOCKET_L} /></clipPath>
        <clipPath id={'sockR' + id}><path d={mirror(SOCKET_L)} /></clipPath>
      </defs>

      {/* ── hood & cloak ── */}
      <g mask={u('fade')}>
      <g filter={u('cloth')}>
        <path d="M200 6C86 6 26 110 24 226C22 332 54 412 78 460H322C346 412 378 332 376 226C374 110 314 6 200 6Z" fill={u('hood')} />
        <path d="M24 226C22 332 54 412 78 460H130C96 400 70 320 74 220C78 130 118 60 170 30C90 46 26 128 24 226Z" fill="#06210f" opacity=".55" />
        <path d="M376 226C378 332 346 412 322 460H270C304 400 330 320 326 220C322 130 282 60 230 30C310 46 374 128 376 226Z" fill="#000" opacity=".35" />
      </g>
      {/* fabric folds */}
      <g fill="none" strokeLinecap="round">
        <path d="M70 140C60 210 64 300 96 440" stroke="#000" strokeOpacity=".45" strokeWidth="10" filter={u('soft')} />
        <path d="M330 140C340 210 336 300 304 440" stroke="#000" strokeOpacity=".5" strokeWidth="12" filter={u('soft')} />
        <path d="M120 40C80 80 60 150 58 230" stroke="#3fd283" strokeOpacity=".28" strokeWidth="2.5" />
        <path d="M150 24C112 50 92 96 86 150" stroke="#3fd283" strokeOpacity=".18" strokeWidth="2" />
        <path d="M282 40C320 80 340 150 342 230" stroke="#3fd283" strokeOpacity=".12" strokeWidth="2" />
      </g>
      {/* deep shadow inside the hood opening */}
      <path d="M200 46C116 46 72 108 70 188C68 276 90 360 128 420H272C310 360 332 276 330 188C328 108 284 46 200 46Z" fill="#000" opacity=".72" filter={u('soft')} />
      <path d="M200 6C86 6 26 110 24 226C22 332 54 412 78 460H322C346 412 378 332 376 226C374 110 314 6 200 6Z" fill={u('hoodRim')} />
      </g>

      {/* ── the mask ── */}
      <g className="faceTilt">
        <path d={FACE} fill="#000" opacity=".6" transform="translate(6 10)" filter={u('soft')} />
        <g filter={u('metal')}>
          <path d={FACE} fill={u('steel')} />
          <path d={BROW_L} fill={u('steelDark')} />
          <path d={mirror(BROW_L)} fill={u('steelDark')} />
          <path d={CHEEK_L} fill="#8f9a94" opacity=".55" />
          <path d={mirror(CHEEK_L)} fill="#2a312e" opacity=".55" />
          <path d="M200 192L180 290Q200 302 220 290Z" fill={u('nose')} />
          <path d="M150 324Q200 338 250 324L244 356Q200 368 156 356Z" fill="#59645f" />
        </g>
        <g clipPath={u('face')}>
          {/* plate seams and the centre ridge */}
          <g fill="none" strokeLinecap="round">
            <path d="M200 86V410" stroke="#121815" strokeWidth="2.5" />
            <path d="M202 86V410" stroke="#dfe8e3" strokeOpacity=".35" strokeWidth="1" />
            <path d={BROW_L} stroke="#0c110e" strokeWidth="2" />
            <path d={mirror(BROW_L)} stroke="#0c110e" strokeWidth="2" />
            <path d="M104 168Q150 142 198 170" stroke="#fff" strokeOpacity=".5" strokeWidth="1.5" />
            <path d="M118 236Q150 246 178 238M182 300Q156 318 132 336" stroke="#0e1311" strokeWidth="2" />
            <path d="M282 236Q250 246 222 238M218 300Q244 318 268 336" stroke="#0e1311" strokeWidth="2" />
            <path d="M124 378Q200 410 276 378" stroke="#0e1311" strokeWidth="2" />
            {/* battle scratches */}
            <path d="M246 120l26 34M252 118l14 22M130 270l18 30M262 280l-10 26M170 100l-8 22" stroke="#f4fbf7" strokeOpacity=".28" strokeWidth="1" />
            <path d="M246 121l26 34M130 271l18 30" stroke="#000" strokeOpacity=".35" strokeWidth="1" />
          </g>
          {/* grime gathering under the brow and in the seams */}
          <ellipse cx="200" cy="200" rx="110" ry="22" fill="#000" opacity=".35" filter={u('soft')} />
          <ellipse cx="270" cy="300" rx="40" ry="70" fill="#000" opacity=".25" filter={u('soft')} />
          {/* green light from the eyes spilling onto the steel */}
          <g className="spill" style={{ mixBlendMode: 'screen' }}>
            <ellipse cx="151" cy="236" rx="60" ry="34" fill={u('spill')} />
            <ellipse cx="249" cy="236" rx="60" ry="34" fill={u('spill')} />
          </g>
        </g>

        <path d="M108 186Q152 176 196 204L196 214Q150 196 110 200Z" fill="#000" opacity=".55" filter={u('soft')} />
        <path d="M292 186Q248 176 204 204L204 214Q250 196 290 200Z" fill="#000" opacity=".55" filter={u('soft')} />
        {/* eye sockets: hollow, angled down toward the nose so he glares */}
        <path d={SOCKET_L} fill="#000" stroke="#0a0f0c" strokeWidth="3" />
        <path d={mirror(SOCKET_L)} fill="#000" stroke="#0a0f0c" strokeWidth="3" />
        <g className={`eyes ${glare ? 'narrow' : ''}`}>
          {eye(EYE_L, SOCKET_L, 'L')}
          {eye(EYE_R, mirror(SOCKET_L), 'R')}
        </g>
        {/* bloom over everything */}
        <g className="bloom" style={{ mixBlendMode: 'screen' }} pointerEvents="none">
          <ellipse cx="151" cy="216" rx="42" ry="13" fill="#35e07a" filter={u('bloom')} transform="rotate(14 151 216)" />
          <ellipse cx="249" cy="216" rx="42" ry="13" fill="#35e07a" filter={u('bloom')} transform="rotate(-14 249 216)" />
        </g>
        {/* lower lid line, so the glow is pinched into a slit */}
        <path d="M116 208Q150 226 184 232" fill="none" stroke="#0a0f0c" strokeWidth="4" />
        <path d={mirror('M116 208Q150 226 184 232')} fill="none" stroke="#0a0f0c" strokeWidth="4" />

        {/* mouth grille */}
        <path d="M160 330Q200 342 240 330L236 350Q200 360 164 350Z" fill="#020504" />
        <g stroke="#7a8680" strokeWidth="4" strokeLinecap="round">
          {[172, 186, 200, 214, 228].map((x) => <path key={x} d={`M${x} ${334 + Math.abs(200 - x) * -0.12}V${352 - Math.abs(200 - x) * 0.1}`} />)}
        </g>
        <path d="M160 330Q200 342 240 330" fill="none" stroke="#e7efea" strokeOpacity=".45" strokeWidth="1.2" />

        {/* rivets */}
        {[[120, 150], [280, 150], [128, 304], [272, 304], [200, 104], [158, 384], [242, 384]].map(([x, y]) => (
          <g key={x + '-' + y}>
            <circle cx={x + 1} cy={y + 2} r="5.5" fill="#000" opacity=".5" />
            <circle cx={x} cy={y} r="5" fill={u('rivet')} />
          </g>
        ))}

        {/* embers drifting off the eyes */}
        <g className="embers">
          {[0, 1, 2, 3, 4, 5].map((n) => (
            <circle key={n} cx={n % 2 ? 249 + (n - 3) * 6 : 151 + (n - 2) * 6} cy="206" r={1.4 + (n % 3) * 0.6} fill="#9dffc4" style={{ animationDelay: `${n * 0.55}s` }} />
          ))}
        </g>
      </g>
    </svg>
  )
}
