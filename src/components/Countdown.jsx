import { useEffect, useState } from 'react'
import { RELEASE } from '../data.js'
import { useLang } from '../i18n.jsx'

export default function Countdown() {
  const { t } = useLang()
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => { const id = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(id) }, [])
  const ms = RELEASE - now
  if (ms <= 0) return <p className="when">{t.ui.out}</p>
  const v = [Math.floor(ms / 864e5), Math.floor(ms / 36e5) % 24, Math.floor(ms / 6e4) % 60, Math.floor(ms / 1e3) % 60]
  return (
    <>
      <div className="count" role="timer">
        {v.map((n, i) => {
          const s = String(n).padStart(2, '0')
          return (
            <div key={i} className="flap">
              <span className="digits">{[...s].map((d, j) => <b key={j + d} className="dg">{d}</b>)}</span>
              <small>{t.ui.cd[i]}</small>
            </div>
          )
        })}
      </div>
      <p className="when"><span className="live" />{t.ui.when}</p>
    </>
  )
}
