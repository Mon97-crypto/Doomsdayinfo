import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { useLang } from '../i18n.jsx'
import { useStored, K } from '../store.js'
import { LESSON_ANSWERS, LESSON_ICONS, LESSON_LINKS } from '../data.js'
import { burst } from '../fx.js'

export default function Lesson() {
  const { n } = useParams()
  const i = Number(n) - 1
  const { t } = useLang()
  const [done, setDone] = useStored(K.lessons, [])
  if (!(i >= 0 && i < 6)) return <Navigate to="/academy" replace />
  return <LessonView key={i} i={i} t={t} done={done} setDone={setDone} />
}

function LessonView({ i, t, done, setDone }) {
  const [step, setStep] = useState(0)
  const [pick, setPick] = useState(null)
  const L = t.lessons[i]
  const a = t.academy
  const total = L.slides.length + 1 // slides + checkpoint
  const atCheck = step === L.slides.length
  const right = pick === LESSON_ANSWERS[i]
  const choose = (k, e) => {
    if (pick === LESSON_ANSWERS[i]) return
    setPick(k)
    if (k === LESSON_ANSWERS[i]) burst(e.clientX, e.clientY, { count: 40, spread: 200 })
    if (k === LESSON_ANSWERS[i] && !done.includes(i)) setDone([...done, i].sort())
  }
  return (
    <section className="wrap section lesson">
      <Link to="/academy" className="crumb">← {a.back}</Link>
      <div className="lessonHead">
        <span className="lIcon big">{LESSON_ICONS[i]}</span>
        <div><small>{a.lesson} {i + 1}</small><h1 className="pageTitle" data-text={L.title}>{L.title}</h1><p className="lede">{L.sub}</p></div>
      </div>
      <div className="steps" aria-hidden="true">{Array.from({ length: total }, (_, k) => <i key={k} className={k <= step ? 'on' : ''} />)}</div>

      {!atCheck ? (
        <article className="slide rise" key={step} data-tilt="4">
          <span className="slideNo">{String(step + 1).padStart(2, '0')}</span>
          <h2>{L.slides[step][0]}</h2>
          <p>{L.slides[step][1]}</p>
        </article>
      ) : (
        <article className="slide check rise" key="check">
          <small className="kicker">{a.checkpoint}</small>
          <h2>{L.q}</h2>
          <div className="opts">
            {L.opts.map((o, k) => (
              <button key={k} className={`opt ${pick !== null && k === pick ? (right ? 'ok' : 'no') : ''} ${right && k === LESSON_ANSWERS[i] ? 'ok' : ''}`}
                onClick={(e) => choose(k, e)} disabled={right}>{o}</button>
            ))}
          </div>
          {pick !== null && (
            <div className={`feedback ${right ? 'ok' : 'no'}`} role="status">
              <b>{right ? a.correct : a.wrong}</b> {right ? L.why : ''}
            </div>
          )}
          {right && (
            <div className="doneRow">
              <span className="badgeEarned">✓ {a.complete}</span>
              <Link className="btn ghost" to={LESSON_LINKS[i]}>{a.tryLab} →</Link>
              {i < 5 ? <Link className="btn" to={`/academy/${i + 2}`}>{a.nextLesson} →</Link> : <Link className="btn" to="/practice">{t.ui.nav.practice} →</Link>}
            </div>
          )}
        </article>
      )}

      <div className="pager">
        <button className="btn ghost" disabled={step === 0} onClick={() => setStep(step - 1)}>← {t.ui.prev}</button>
        {!atCheck && <button className="btn" onClick={() => setStep(step + 1)}>{step === L.slides.length - 1 ? a.checkpoint : t.ui.next} →</button>}
      </div>
    </section>
  )
}
