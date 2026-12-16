import { useStored, K } from './store.js'
import { WATCH } from './data.js'

export function useProgress() {
  const [lessons] = useStored(K.lessons, [])
  const [quizBest] = useStored(K.quiz, 0) // percent 0-100
  const [cards] = useStored(K.cards, [])
  const [watched] = useStored(K.watched, {})
  const must = WATCH.filter((w) => w.pri === 1)
  const mustSeen = must.filter((w) => watched[w.id]).length
  const seen = WATCH.filter((w) => watched[w.id]).length
  const ready = Math.round(
    (lessons.length / 6) * 50 + (quizBest / 100) * 25 + (Math.min(cards.length, 16) / 16) * 15 + (mustSeen / must.length) * 10,
  )
  return { lessons, quizBest, cards, watched, seen, ready: Math.min(100, ready) }
}
