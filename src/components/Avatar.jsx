import { TEAMS } from '../data.js'
import { markBroken, usePhoto } from '../photos.js'

// Round portrait: the actor's photo when it loads, otherwise team-coloured initials.
export default function Avatar({ c, size = 52, big = false }) {
  const photo = usePhoto(c.id)
  return (
    <span className={`avatar ${photo ? 'hasPhoto' : ''}`} style={{ '--c': TEAMS[c.team].color, width: size, height: size, fontSize: size * 0.36 }} aria-hidden="true">
      {photo
        ? <img src={big ? photo.src : photo.small} alt="" loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={() => markBroken(c.id)} />
        : c.ini}
    </span>
  )
}
