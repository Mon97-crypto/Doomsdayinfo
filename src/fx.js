// Global interaction effects, wired once with event delegation:
//  [data-tilt]  -> 3D tilt + holographic glare that follows the pointer
//  .btn         -> magnetic pull toward the pointer
//  .reveal      -> fades/rises in when scrolled into view
//  --scroll / --scroll-p on :root for parallax and the progress bar
//  burst(x, y)  -> emerald particle burst (used for correct answers)

const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const fine = () => window.matchMedia('(pointer: fine)').matches

export function initFX() {
  const root = document.documentElement
  let tilted = null
  let magnet = null

  const resetTilt = (el) => { if (el) { el.style.removeProperty('--rx'); el.style.removeProperty('--ry'); el.classList.remove('tilting') } }
  const resetMag = (el) => { if (el) el.style.removeProperty('--tx'); if (el) el.style.removeProperty('--ty') }

  const onMove = (e) => {
    if (!fine() || reduce()) return
    const t = e.target.closest?.('[data-tilt]')
    if (t !== tilted) { resetTilt(tilted); tilted = t }
    if (t) {
      const b = t.getBoundingClientRect()
      const px = (e.clientX - b.left) / b.width, py = (e.clientY - b.top) / b.height
      const max = Number(t.dataset.tilt) || 8
      t.style.setProperty('--rx', `${(0.5 - py) * max}deg`)
      t.style.setProperty('--ry', `${(px - 0.5) * max}deg`)
      t.style.setProperty('--mx', `${px * 100}%`)
      t.style.setProperty('--my', `${py * 100}%`)
      t.classList.add('tilting')
    }
    const m = e.target.closest?.('.btn, .magnetic')
    if (m !== magnet) { resetMag(magnet); magnet = m }
    if (m) {
      const b = m.getBoundingClientRect()
      m.style.setProperty('--tx', `${(e.clientX - (b.left + b.width / 2)) * 0.22}px`)
      m.style.setProperty('--ty', `${(e.clientY - (b.top + b.height / 2)) * 0.3}px`)
    }
  }
  const onLeave = () => { resetTilt(tilted); tilted = null; resetMag(magnet); magnet = null }

  const onScroll = () => {
    const max = root.scrollHeight - root.clientHeight
    root.style.setProperty('--scroll', String(window.scrollY))
    root.style.setProperty('--scroll-p', String(max > 0 ? window.scrollY / max : 0))
  }

  // reveal-on-scroll
  const io = new IntersectionObserver((entries) => {
    for (const en of entries) if (en.isIntersecting) { en.target.dataset.in = '1'; io.unobserve(en.target) }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 })
  const scan = () => document.querySelectorAll('.reveal:not([data-in]):not([data-io])').forEach((el) => { el.dataset.io = '1'; io.observe(el) })
  const mo = new MutationObserver(scan)
  mo.observe(document.body, { childList: true, subtree: true })
  scan()

  document.addEventListener('pointermove', onMove, { passive: true })
  document.addEventListener('pointerleave', onLeave)
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
  return () => {
    document.removeEventListener('pointermove', onMove)
    document.removeEventListener('pointerleave', onLeave)
    window.removeEventListener('scroll', onScroll)
    mo.disconnect(); io.disconnect()
  }
}

export function burst(x, y, opts = {}) {
  if (reduce()) return
  const n = opts.count ?? 26
  const colors = opts.colors ?? ['#35e07a', '#9ff0bd', '#d2aa52', '#ffffff']
  for (let i = 0; i < n; i++) {
    const s = document.createElement('i')
    s.className = 'spark'
    const a = Math.random() * Math.PI * 2
    const d = 60 + Math.random() * (opts.spread ?? 120)
    s.style.left = `${x}px`
    s.style.top = `${y}px`
    s.style.setProperty('--dx', `${Math.cos(a) * d}px`)
    s.style.setProperty('--dy', `${Math.sin(a) * d - 30}px`)
    s.style.setProperty('--c', colors[i % colors.length])
    s.style.setProperty('--s', `${4 + Math.random() * 6}px`)
    s.style.animationDelay = `${Math.random() * 0.08}s`
    document.body.appendChild(s)
    setTimeout(() => s.remove(), 1100)
  }
}

export const burstAt = (el, opts) => {
  const b = el.getBoundingClientRect()
  burst(b.left + b.width / 2, b.top + b.height / 2, opts)
}
