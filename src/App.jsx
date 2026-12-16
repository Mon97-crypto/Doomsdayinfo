import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header.jsx'
import Cosmos from './components/Cosmos.jsx'
import Cursor from './components/Cursor.jsx'
import Palette from './components/Palette.jsx'
import { useLang } from './i18n.jsx'
import { initFX } from './fx.js'
import Home from './pages/Home.jsx'
import Academy from './pages/Academy.jsx'
import Lesson from './pages/Lesson.jsx'
import Multiverse from './pages/Multiverse.jsx'
import Timeline from './pages/Timeline.jsx'
import Characters from './pages/Characters.jsx'
import Web from './pages/Web.jsx'
import Practice from './pages/Practice.jsx'
import Watch from './pages/Watch.jsx'

export default function App() {
  const { t } = useLang()
  const loc = useLocation()
  useEffect(() => initFX(), [])
  useEffect(() => { window.scrollTo({ top: 0 }) }, [loc.pathname])
  return (
    <>
      <Cosmos />
      <div className="grain" aria-hidden="true" />
      <div className="scrollbar" aria-hidden="true" />
      <div className="dedication" role="note"><span className="dPill"><span className="dHeart" aria-hidden="true">✦</span><span className="dText">For Sathish and Divya</span><span className="dHeart" aria-hidden="true">✦</span></span></div>
      <Header />
      <div className="portal" key={'p' + loc.pathname} aria-hidden="true"><i /><i /></div>
      <main key={loc.pathname} className="page">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/academy" element={<Academy />} />
          <Route path="/academy/:n" element={<Lesson />} />
          <Route path="/multiverse" element={<Multiverse />} />
          <Route path="/timeline" element={<Timeline />} />
          <Route path="/characters" element={<Characters />} />
          <Route path="/web" element={<Web />} />
          <Route path="/practice" element={<Practice />} />
          <Route path="/watch" element={<Watch />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <footer className="foot"><div className="wrap"><p>{t.ui.spoiler}</p><p>{t.ui.foot}</p><p>{t.ui.photosNote}</p><p className="kbdHint">⌕ <kbd>/</kbd> · <kbd>⌘K</kbd></p></div></footer>
      <Palette />
      <Cursor />
    </>
  )
}
