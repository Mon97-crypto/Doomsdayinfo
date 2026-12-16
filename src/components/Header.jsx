import { Link, NavLink } from 'react-router-dom'
import { LANGS, useLang } from '../i18n.jsx'
import { useProgress } from '../progress.js'
import Ring from './Ring.jsx'

const ROUTES = [['/', 'home'], ['/academy', 'academy'], ['/multiverse', 'multiverse'], ['/timeline', 'timeline'], ['/characters', 'characters'], ['/web', 'web'], ['/practice', 'practice'], ['/watch', 'watch']]

export default function Header() {
  const { t, lang, setLang } = useLang()
  const { ready } = useProgress()
  return (
    <header className="top">
      <div className="wrap bar">
        <Link to="/" className="brand"><span className="dot" />DOOMSDAY<span className="brand2"> · BRIEFING</span></Link>
        <Link to="/" className="readyPill" title={t.ui.readyTitle}>
          <Ring value={ready} size={34} stroke={4} label={t.ui.readyTitle} /><span>{t.ui.ready}</span>
        </Link>
        <div className="langs" role="group" aria-label="Language">
          {LANGS.map((l) => <button key={l.id} aria-pressed={l.id === lang} onClick={() => setLang(l.id)}>{l.label}</button>)}
        </div>
      </div>
      <nav className="wrap scroll" aria-label="Sections">
        {ROUTES.map(([to, k]) => <NavLink key={to} to={to} end={to === '/'}>{t.ui.nav[k]}</NavLink>)}
      </nav>
    </header>
  )
}
