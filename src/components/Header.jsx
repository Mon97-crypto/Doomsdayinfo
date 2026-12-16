import { Link, NavLink } from 'react-router-dom'
import { LANGS, useLang } from '../i18n.jsx'
import { useProgress } from '../progress.js'
import Ring from './Ring.jsx'

export const ROUTES = [['/', 'home', '⌂'], ['/academy', 'academy', '✦'], ['/multiverse', 'multiverse', '◎'], ['/timeline', 'timeline', '≋'], ['/characters', 'characters', '◆'], ['/web', 'web', '⌬'], ['/practice', 'practice', '?'], ['/watch', 'watch', '▶']]

export default function Header() {
  const { t, lang, setLang } = useLang()
  const { ready } = useProgress()
  const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform)
  return (
    <>
      <header className="top">
        <div className="bar">
          <Link to="/" className="brand"><span className="sigil" aria-hidden="true"><i /></span>DOOMSDAY<span className="brand2"> · BRIEFING</span></Link>
          <nav className="deskNav" aria-label="Sections">
            {ROUTES.map(([to, k]) => <NavLink key={to} to={to} end={to === '/'}>{t.ui.nav[k]}</NavLink>)}
          </nav>
          <button className="searchBtn" onClick={() => window.dispatchEvent(new Event('dd-palette'))} aria-label={t.ui.search}>
            <span>⌕</span><kbd>{isMac ? '⌘K' : 'Ctrl K'}</kbd>
          </button>
          <Link to="/" className="readyPill" title={t.ui.readyTitle}><Ring value={ready} size={36} stroke={4} label={t.ui.readyTitle} /></Link>
          <div className="langs" role="group" aria-label="Language">
            {LANGS.map((l) => <button key={l.id} aria-pressed={l.id === lang} onClick={() => setLang(l.id)}>{l.label}</button>)}
          </div>
        </div>
      </header>
      <nav className="dock" aria-label="Sections">
        {ROUTES.map(([to, k, ic]) => <NavLink key={to} to={to} end={to === '/'}><span className="di">{ic}</span><small>{t.ui.nav[k]}</small></NavLink>)}
      </nav>
    </>
  )
}
