import { useEffect, useRef } from 'react'

// Glowing reticle that trails the pointer and swells over anything clickable (mouse only).
export default function Cursor() {
  const ring = useRef(null), dot = useRef(null)
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    document.documentElement.classList.add('has-cursor')
    let x = -100, y = -100, rx = -100, ry = -100, raf
    const move = (e) => {
      x = e.clientX; y = e.clientY
      const hot = e.target.closest?.('a, button, input, label, [role=button], .uni, .node')
      ring.current?.classList.toggle('hot', !!hot)
    }
    const down = () => ring.current?.classList.add('press')
    const up = () => ring.current?.classList.remove('press')
    const loop = () => {
      rx += (x - rx) * 0.18; ry += (y - ry) * 0.18
      if (ring.current) ring.current.style.transform = `translate(${rx}px, ${ry}px)`
      if (dot.current) dot.current.style.transform = `translate(${x}px, ${y}px)`
      raf = requestAnimationFrame(loop)
    }
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('pointermove', move); window.removeEventListener('pointerdown', down); window.removeEventListener('pointerup', up); document.documentElement.classList.remove('has-cursor') }
  }, [])
  return <><div ref={ring} className="cur-ring" aria-hidden="true" /><div ref={dot} className="cur-dot" aria-hidden="true" /></>
}
