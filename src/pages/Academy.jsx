import { Link } from 'react-router-dom'
import { useLang } from '../i18n.jsx'
import { useStored, K } from '../store.js'
import { LESSON_ICONS } from '../data.js'

export default function Academy() {
  const { t } = useLang()
  const [done] = useStored(K.lessons, [])
  const a = t.academy
  return (
    <section className="wrap section">
      <h1 className="pageTitle" data-text={a.title}>{a.title}</h1>
      <p className="lede">{a.lede}</p>
      <div className="meter wide"><i style={{ width: `${(done.length / 6) * 100}%` }} /></div>
      <ol className="lessons">
        {t.lessons.map((l, i) => {
          const ok = done.includes(i)
          return (
            <li key={i}>
              <Link to={`/academy/${i + 1}`} className={`lessonCard reveal ${ok ? 'ok' : ''}`} data-tilt="5" style={{ transitionDelay: `${i * 70}ms` }}>
                <span className="lIcon">{LESSON_ICONS[i]}</span>
                <span className="lBody">
                  <small>{a.lesson} {i + 1} · {a.min}</small>
                  <b>{l.title}</b>
                  <span>{l.sub}</span>
                </span>
                <span className="lState" aria-label={ok ? a.completed : ''}>{ok ? '✓' : '→'}</span>
              </Link>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
