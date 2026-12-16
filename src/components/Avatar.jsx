import { TEAMS } from '../data.js'

export default function Avatar({ c, size = 52 }) {
  return (
    <span className="avatar" style={{ '--c': TEAMS[c.team].color, width: size, height: size, fontSize: size * 0.36 }} aria-hidden="true">
      {c.ini}
    </span>
  )
}
