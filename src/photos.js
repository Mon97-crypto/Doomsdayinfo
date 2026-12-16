import { useEffect, useState } from 'react'

// Real actor photos, loaded in the visitor's browser from each actor's Wikipedia article.
// Wikipedia's lead photos of living people are freely licensed images hosted on Wikimedia Commons;
// each photo links back to its Commons page, which names the photographer and licence.
// If a photo cannot be loaded (offline, blocked), the coloured initials badge is shown instead.
const WIKI = {
  doom: ['Robert Downey Jr.'],
  sam: ['Anthony Mackie'],
  steve: ['Chris Evans (actor)'],
  torres: ['Danny Ramirez'],
  antman: ['Paul Rudd'],
  shangchi: ['Simu Liu'],
  thor: ['Chris Hemsworth'],
  loki: ['Tom Hiddleston'],
  yelena: ['Florence Pugh'],
  bucky: ['Sebastian Stan'],
  alexei: ['David Harbour'],
  walker: ['Wyatt Russell'],
  ghost: ['Hannah John-Kamen'],
  bob: ['Lewis Pullman'],
  shuri: ['Letitia Wright'],
  mbaku: ['Winston Duke'],
  namor: ['Tenoch Huerta', 'Tenoch Huerta Mejía'],
  reed: ['Pedro Pascal'],
  sue: ['Vanessa Kirby'],
  johnny: ['Joseph Quinn (actor)', 'Joseph Quinn'],
  ben: ['Ebon Moss-Bachrach'],
  xavier: ['Patrick Stewart'],
  magneto: ['Ian McKellen'],
  cyclops: ['James Marsden'],
  beast: ['Kelsey Grammer'],
  mystique: ['Rebecca Romijn'],
  nightcrawler: ['Alan Cumming'],
  gambit: ['Channing Tatum'],
}

const KEY = 'dd-photos-v1'
const WEEK = 7 * 864e5
let cache = {}
try { cache = JSON.parse(localStorage.getItem(KEY) || '{}') } catch { cache = {} }
const pending = {}
const listeners = new Set()

const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cache)) } catch { /* storage full or blocked */ } }

// "…/thumb/a/ab/Name.jpg/320px-Name.jpg" -> the Commons file page that credits the photographer.
function commonsPage(url) {
  const m = url.match(/\/(?:commons|en)\/(?:thumb\/)?[0-9a-f]\/[0-9a-f]{2}\/([^/]+)/)
  return m ? `https://commons.wikimedia.org/wiki/File:${m[1]}` : null
}

async function lookup(id) {
  for (const title of WIKI[id] || []) {
    try {
      const r = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title.replace(/ /g, '_'))}`)
      if (!r.ok) continue
      const j = await r.json()
      const ok = j.type === 'standard' && j.thumbnail?.source && /actor|actress|comedian|performer/i.test(j.description || j.extract || '')
      if (!ok) continue
      const src = j.thumbnail.source
      const big = src.replace(/\/(\d+)px-/, '/480px-')
      return { src: big, small: src, credit: commonsPage(src) || j.content_urls?.desktop?.page, ts: Date.now() }
    } catch { /* network error: try the next title, then give up quietly */ }
  }
  return { none: true, ts: Date.now() }
}

function load(id) {
  const hit = cache[id]
  if (hit && Date.now() - hit.ts < (hit.none ? 864e5 : WEEK)) return
  if (pending[id]) return
  pending[id] = lookup(id).then((v) => {
    cache[id] = v
    save()
    delete pending[id]
    listeners.forEach((f) => f())
  })
}

export function usePhoto(id) {
  const [, bump] = useState(0)
  useEffect(() => {
    const f = () => bump((n) => n + 1)
    listeners.add(f)
    load(id)
    return () => listeners.delete(f)
  }, [id])
  const v = cache[id]
  return v && !v.none ? v : null
}

// A photo that failed to download (deleted or blocked) falls back to initials for this visit.
export function markBroken(id) {
  cache[id] = { none: true, ts: Date.now() }
  listeners.forEach((f) => f())
}
